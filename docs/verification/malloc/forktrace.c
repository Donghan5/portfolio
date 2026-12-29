// fork() probe that also records what a hung child is waiting for.
//   LD_PRELOAD=/path/libft_malloc.so ./forktrace <rounds> <churn threads: 0 or 1>
#define _GNU_SOURCE
#include <dlfcn.h>
#include <pthread.h>
#include <signal.h>
#include <stdatomic.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/syscall.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>

static atomic_int g_stop;

static void *churn(void *arg) {
    while (!atomic_load(&g_stop)) {
        void *p = malloc(64);
        free(p);
    }
    return arg;
}

// True if the process is blocked in futex() on the allocator's own mutex.
static int waits_on(pid_t pid, void *mutex) {
    char path[64];
    long nr = -1;
    unsigned long addr = 0;
    snprintf(path, sizeof path, "/proc/%d/syscall", pid);
    FILE *f = fopen(path, "r");
    if (!f)
        return 0;
    int n = fscanf(f, "%ld %lx", &nr, &addr);
    fclose(f);
    return n == 2 && nr == SYS_futex && mutex && addr == (unsigned long)mutex;
}

int main(int argc, char **argv) {
    int rounds = argc > 1 ? atoi(argv[1]) : 50, threads = argc > 2 ? atoi(argv[2]) : 1;
    int ok = 0, hung = 0, on_mutex = 0;
    void *mutex = dlsym(RTLD_DEFAULT, "g_malloc_mutex");
    pthread_t t;
    if (threads)
        pthread_create(&t, NULL, churn, NULL);
    for (int i = 0; i < rounds; i++) {
        pid_t pid = fork();
        if (pid == 0) {
            free(malloc(32));
            _exit(0);
        }
        int status, done = 0;
        for (int ms = 0; ms < 1000 && !done; ms++) {
            done = waitpid(pid, &status, WNOHANG) == pid;
            if (!done)
                nanosleep(&(struct timespec){0, 1000000}, NULL);
        }
        if (done) {
            ok += WIFEXITED(status) && WEXITSTATUS(status) == 0;
            continue;
        }
        hung++;
        on_mutex += waits_on(pid, mutex);
        kill(pid, SIGKILL);
        waitpid(pid, &status, 0);
    }
    atomic_store(&g_stop, 1);
    if (threads)
        pthread_join(t, NULL);
    const char *lib = getenv("LD_PRELOAD");
    printf("{\"preload\":\"%s\",\"probe\":\"fork_trace\",\"other_threads\":%d,\"rounds\":%d,\"ok\":%d,"
           "\"hung\":%d,\"hung_on_g_malloc_mutex\":%d}\n",
           lib && *lib ? lib : "glibc", threads, rounds, ok, hung, on_mutex);
    return 0;
}
