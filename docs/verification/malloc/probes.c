// Behaviour probes that are not about speed. Run once with each allocator:
//   ./probes                         (glibc)
//   LD_PRELOAD=/path/libft_malloc.so ./probes
// Prints one JSON line per probe.
#define _GNU_SOURCE
#include <pthread.h>
#include <signal.h>
#include <stdatomic.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

static const char *allocator_label(void) {
    const char *preload = getenv("LD_PRELOAD");
    if (!preload || !*preload)
        return "glibc";
    const char *slash = strrchr(preload, '/');
    return slash ? slash + 1 : preload;
}

// malloc(0) may return NULL or a unique pointer; programs differ in how they treat NULL.
static void probe_malloc_zero(void) {
    void *p = malloc(0);
    printf("{\"allocator\":\"%s\",\"probe\":\"malloc_zero\",\"returns_null\":%s}\n", allocator_label(),
           p ? "false" : "true");
    free(p);
}

// aligned_alloc and posix_memalign are not part of the library, so they come from glibc.
// This checks what the replaced free and realloc do with such a pointer.
static void probe_foreign_pointer(void) {
    void *aligned = aligned_alloc(64, 256);
    void *memaligned = NULL;
    int rc = posix_memalign(&memaligned, 64, 256);
    memset(aligned, 'a', 256);
    void *grown = realloc(aligned, 4096);
    int kept = grown != NULL && ((unsigned char *)grown)[255] == 'a';
    printf("{\"allocator\":\"%s\",\"probe\":\"foreign_pointer\",\"posix_memalign_rc\":%d,"
           "\"realloc_of_aligned_alloc_ok\":%s}\n",
           allocator_label(), rc, kept ? "true" : "false");
    free(grown ? grown : aligned);
    free(memaligned);
}

static atomic_int g_stop;

static void *churn_allocator(void *arg) {
    (void)arg;
    while (!atomic_load(&g_stop)) {
        void *p = malloc(64);
        free(p);
    }
    return NULL;
}

// fork() while another thread is inside malloc: the child inherits the lock state.
// A child that cannot finish malloc + free within 2 s is counted as hung.
static void probe_fork_while_threaded(int rounds) {
    pthread_t thread;
    int hung = 0, ok = 0;
    pthread_create(&thread, NULL, churn_allocator, NULL);
    for (int i = 0; i < rounds; i++) {
        pid_t pid = fork();
        if (pid == 0) {
            alarm(2);
            free(malloc(32));
            _exit(0);
        }
        int status;
        waitpid(pid, &status, 0);
        if (WIFSIGNALED(status) && WTERMSIG(status) == SIGALRM)
            hung++;
        else if (WIFEXITED(status) && WEXITSTATUS(status) == 0)
            ok++;
    }
    atomic_store(&g_stop, 1);
    pthread_join(thread, NULL);
    printf("{\"allocator\":\"%s\",\"probe\":\"fork_while_threaded\",\"rounds\":%d,\"ok\":%d,\"hung\":%d}\n",
           allocator_label(), rounds, ok, hung);
}

int main(int argc, char **argv) {
    int rounds = argc > 1 ? atoi(argv[1]) : 200;
    setvbuf(stdout, NULL, _IONBF, 0);
    probe_malloc_zero();
    probe_foreign_pointer();
    probe_fork_while_threaded(rounds);
    return 0;
}
