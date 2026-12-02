// Allocator benchmark: one binary, the allocator is chosen with LD_PRELOAD.
// Uses only malloc, free, and realloc, so an allocator that implements just
// those three can be measured. Prints one JSON line per run.
#define _GNU_SOURCE
#include <fcntl.h>
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <unistd.h>

enum workload { PAIRS, BATCH, RANDOM, REALLOC, HANDOFF };
static const char *workload_names[] = {"pairs", "batch", "random", "realloc", "handoff"};

struct config {
    enum workload workload;
    const char *size_name;
    size_t size_min;
    size_t size_max;
    long ops;  // per thread
    long live; // per thread
    int threads;
    double max_seconds;
};

struct thread_state {
    const struct config *cfg;
    int id;
    uint64_t rng;
    long ops_done;
    long null_returns;
    long corrupt;
    double fill_seconds;
    void **slots;
    size_t *sizes;
};

static struct config g_cfg;
static struct thread_state *g_threads;
static pthread_barrier_t g_barrier;
static double g_deadline;
static size_t g_live_bytes_peak;

static double now_seconds(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec / 1e9;
}

static uint64_t next_random(uint64_t *state) {
    *state ^= *state << 13;
    *state ^= *state >> 7;
    *state ^= *state << 17;
    return *state;
}

// "mixed" draws 90% tiny (16-128), 9% small (129-1024), 1% large (1025-65536).
static size_t pick_size(struct thread_state *t) {
    const struct config *c = t->cfg;
    uint64_t r = next_random(&t->rng);
    if (strcmp(c->size_name, "mixed") != 0)
        return c->size_min + r % (c->size_max - c->size_min + 1);
    unsigned bucket = (r >> 32) % 100;
    if (bucket < 90)
        return 16 + r % 113;
    if (bucket < 99)
        return 129 + r % 896;
    return 1025 + r % 64512;
}

// Tag the first and last bytes so overlapping or corrupted blocks are detected on free.
static void tag_block(unsigned char *p, size_t size, unsigned char tag) {
    size_t head = size < 8 ? size : 8;
    memset(p, tag, head);
    p[size - 1] = tag;
}

static int block_is_intact(const unsigned char *p, size_t size, unsigned char tag) {
    size_t head = size < 8 ? size : 8;
    for (size_t i = 0; i < head; i++)
        if (p[i] != tag)
            return 0;
    return p[size - 1] == tag;
}

static unsigned char tag_for(int thread_id, long slot) {
    return (unsigned char)(0x5a ^ thread_id ^ (slot * 31));
}

static void fill_slot(struct thread_state *t, long slot) {
    size_t size = pick_size(t);
    void *p = malloc(size);
    t->slots[slot] = p;
    t->sizes[slot] = size;
    if (!p) {
        t->null_returns++;
        return;
    }
    tag_block(p, size, tag_for(t->id, slot));
}

static void release_slot(struct thread_state *t, struct thread_state *owner, long slot) {
    void *p = owner->slots[slot];
    if (!p)
        return;
    if (!block_is_intact(p, owner->sizes[slot], tag_for(owner->id, slot)))
        t->corrupt++;
    free(p);
    owner->slots[slot] = NULL;
}

static void run_pairs(struct thread_state *t) {
    while (t->ops_done < t->cfg->ops) {
        fill_slot(t, 0);
        release_slot(t, t, 0);
        if ((++t->ops_done & 1023) == 0 && now_seconds() > g_deadline)
            return;
    }
}

static void run_batch(struct thread_state *t) {
    long live = t->cfg->live;
    while (t->ops_done < t->cfg->ops) {
        for (long i = 0; i < live; i++)
            fill_slot(t, i);
        for (long i = 0; i < live; i++)
            release_slot(t, t, i);
        t->ops_done += live;
        if (now_seconds() > g_deadline)
            return;
    }
}

static void run_random(struct thread_state *t) {
    long live = t->cfg->live;
    double start = now_seconds();
    for (long i = 0; i < live; i++)
        fill_slot(t, i);
    t->fill_seconds = now_seconds() - start;
    while (t->ops_done < t->cfg->ops) {
        long slot = next_random(&t->rng) % live;
        release_slot(t, t, slot);
        fill_slot(t, slot);
        if ((++t->ops_done & 255) == 0 && now_seconds() > g_deadline)
            break;
    }
}

// Grow one buffer from 16 bytes to size_max in 16-byte steps, keeping its contents.
static void run_realloc(struct thread_state *t) {
    size_t max = t->cfg->size_max;
    while (t->ops_done < t->cfg->ops) {
        unsigned char *p = NULL;
        for (size_t size = 16; size <= max; size += 16) {
            unsigned char *grown = realloc(p, size);
            if (!grown) {
                t->null_returns++;
                break;
            }
            if (p && grown[size - 17] != (unsigned char)(size - 16))
                t->corrupt++;
            grown[size - 1] = (unsigned char)size;
            p = grown;
            t->ops_done++;
        }
        free(p);
        if (now_seconds() > g_deadline)
            return;
    }
}

// Every thread allocates a batch; after a barrier each frees the next thread's batch.
static void run_handoff(struct thread_state *t) {
    long live = t->cfg->live;
    struct thread_state *neighbour = &g_threads[(t->id + 1) % t->cfg->threads];
    while (t->ops_done < t->cfg->ops) {
        for (long i = 0; i < live; i++)
            fill_slot(t, i);
        pthread_barrier_wait(&g_barrier);
        for (long i = 0; i < live; i++)
            release_slot(t, neighbour, i);
        t->ops_done += live;
        pthread_barrier_wait(&g_barrier);
    }
}

static void *run_thread(void *arg) {
    struct thread_state *t = arg;
    switch (t->cfg->workload) {
    case PAIRS: run_pairs(t); break;
    case BATCH: run_batch(t); break;
    case RANDOM: run_random(t); break;
    case REALLOC: run_realloc(t); break;
    case HANDOFF: run_handoff(t); break;
    }
    return NULL;
}

// Reads a "Name:   123 kB" field from /proc/self/status without allocating.
static long read_status_kb(const char *field) {
    char buf[4096];
    int fd = open("/proc/self/status", O_RDONLY);
    ssize_t n = fd < 0 ? -1 : read(fd, buf, sizeof(buf) - 1);
    if (fd >= 0)
        close(fd);
    if (n <= 0)
        return -1;
    buf[n] = '\0';
    char *line = strstr(buf, field);
    return line ? strtol(line + strlen(field) + 1, NULL, 10) : -1;
}

static size_t sum_live_bytes(void) {
    size_t total = 0;
    for (int i = 0; i < g_cfg.threads; i++)
        for (long s = 0; s < g_cfg.live; s++)
            if (g_threads[i].slots[s])
                total += g_threads[i].sizes[s];
    return total;
}

static int parse_size_class(const char *name) {
    static const struct {
        const char *name;
        size_t min, max;
    } classes[] = {{"tiny", 16, 128}, {"small", 129, 1024}, {"large", 1025, 65536}, {"mixed", 16, 65536}};
    for (size_t i = 0; i < sizeof(classes) / sizeof(classes[0]); i++) {
        if (strcmp(name, classes[i].name) == 0) {
            g_cfg.size_name = classes[i].name;
            g_cfg.size_min = classes[i].min;
            g_cfg.size_max = classes[i].max;
            return 0;
        }
    }
    return -1;
}

static int parse_workload(const char *name) {
    for (int i = 0; i <= HANDOFF; i++) {
        if (strcmp(name, workload_names[i]) == 0) {
            g_cfg.workload = i;
            return 0;
        }
    }
    return -1;
}

static int parse_args(int argc, char **argv) {
    g_cfg = (struct config){PAIRS, "tiny", 16, 128, 1000000, 1000, 1, 20.0};
    for (int i = 1; i + 1 < argc; i += 2) {
        const char *key = argv[i], *val = argv[i + 1];
        if (!strcmp(key, "--workload") && parse_workload(val) == 0)
            continue;
        if (!strcmp(key, "--size") && parse_size_class(val) == 0)
            continue;
        if (!strcmp(key, "--ops"))
            g_cfg.ops = atol(val);
        else if (!strcmp(key, "--live"))
            g_cfg.live = atol(val);
        else if (!strcmp(key, "--threads"))
            g_cfg.threads = atoi(val);
        else if (!strcmp(key, "--max-seconds"))
            g_cfg.max_seconds = atof(val);
        else
            return -1;
    }
    return g_cfg.ops > 0 && g_cfg.live > 0 && g_cfg.threads > 0 ? 0 : -1;
}

static const char *allocator_label(void) {
    const char *preload = getenv("LD_PRELOAD");
    if (!preload || !*preload)
        return "glibc";
    const char *slash = strrchr(preload, '/');
    return slash ? slash + 1 : preload;
}

// VmHWM can lag behind VmRSS, so the peak is at least the last RSS seen.
static long peak_rss_kb(long rss_live) {
    long hwm = read_status_kb("VmHWM:");
    return hwm > rss_live ? hwm : rss_live;
}

static void print_result(double seconds, long rss_base, long rss_live) {
    long ops = 0, nulls = 0, corrupt = 0;
    double fill = 0;
    for (int i = 0; i < g_cfg.threads; i++) {
        if (g_threads[i].fill_seconds > fill)
            fill = g_threads[i].fill_seconds;
        ops += g_threads[i].ops_done;
        nulls += g_threads[i].null_returns;
        corrupt += g_threads[i].corrupt;
    }
    printf("{\"allocator\":\"%s\",\"workload\":\"%s\",\"size\":\"%s\",\"threads\":%d,"
           "\"live_per_thread\":%ld,\"fill_seconds\":%.4f,\"ops\":%ld,\"seconds\":%.4f,"
           "\"mops_per_s\":%.4f,"
           "\"complete\":%s,\"null_returns\":%ld,\"corrupt\":%ld,"
           "\"rss_base_kb\":%ld,\"rss_live_kb\":%ld,\"rss_peak_kb\":%ld,\"rss_end_kb\":%ld,"
           "\"live_bytes_peak\":%zu}\n",
           allocator_label(), workload_names[g_cfg.workload], g_cfg.size_name,
           g_cfg.threads, g_cfg.live, fill, ops, seconds - fill, ops / (seconds - fill) / 1e6,
           ops >= g_cfg.ops * g_cfg.threads ? "true" : "false", nulls, corrupt, rss_base, rss_live,
           peak_rss_kb(rss_live), read_status_kb("VmRSS:"), g_live_bytes_peak);
}

int main(int argc, char **argv) {
    if (parse_args(argc, argv) != 0) {
        fprintf(stderr, "usage: bench --workload pairs|batch|random|realloc|handoff "
                        "--size tiny|small|large|mixed [--ops N] [--live K] [--threads T] "
                        "[--max-seconds S]\n");
        return 2;
    }
    // Allocate bookkeeping before taking the baseline so only the workload is measured.
    g_threads = calloc(g_cfg.threads, sizeof(*g_threads));
    pthread_t *ids = calloc(g_cfg.threads, sizeof(*ids));
    for (int i = 0; i < g_cfg.threads; i++) {
        g_threads[i] = (struct thread_state){.cfg = &g_cfg,
                                             .id = i,
                                             .rng = 0x9e3779b97f4a7c15ULL * (i + 1),
                                             .slots = calloc(g_cfg.live, sizeof(void *)),
                                             .sizes = calloc(g_cfg.live, sizeof(size_t))};
    }
    pthread_barrier_init(&g_barrier, NULL, g_cfg.threads);
    long rss_base = read_status_kb("VmRSS:");
    double start = now_seconds();
    g_deadline = start + g_cfg.max_seconds;
    for (int i = 0; i < g_cfg.threads; i++)
        pthread_create(&ids[i], NULL, run_thread, &g_threads[i]);
    for (int i = 0; i < g_cfg.threads; i++)
        pthread_join(ids[i], NULL);
    double seconds = now_seconds() - start;
    // For "random", blocks are still live here: this is the steady-state footprint.
    g_live_bytes_peak = sum_live_bytes();
    long rss_live = read_status_kb("VmRSS:");
    for (int i = 0; i < g_cfg.threads; i++)
        for (long s = 0; s < g_cfg.live; s++)
            release_slot(&g_threads[i], &g_threads[i], s);
    print_result(seconds, rss_base, rss_live);
    return 0;
}
