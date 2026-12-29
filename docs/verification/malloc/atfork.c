// Experiment only: holds g_malloc_mutex across fork(), from outside the allocator.
#include <pthread.h>
extern pthread_mutex_t g_malloc_mutex;
static void lock(void) { pthread_mutex_lock(&g_malloc_mutex); }
static void unlock(void) { pthread_mutex_unlock(&g_malloc_mutex); }
__attribute__((constructor)) static void init(void) { pthread_atfork(lock, unlock, unlock); }
