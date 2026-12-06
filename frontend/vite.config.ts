import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Commit info for /status and /version.json. The CD workflow sets BUILD_COMMIT_*;
// Vercel's own Git builds set VERCEL_GIT_COMMIT_*. Locally both are missing, so
// /status shows "local". `||` also skips empty strings from `vercel pull`.
const env = process.env;
const fullSha = env.BUILD_COMMIT_SHA || env.VERCEL_GIT_COMMIT_SHA || null;
const buildInfo = {
  sha: fullSha?.slice(0, 7) ?? null,
  message: env.BUILD_COMMIT_MESSAGE || env.VERCEL_GIT_COMMIT_MESSAGE || null,
  ref: env.BUILD_COMMIT_REF || env.VERCEL_GIT_COMMIT_REF || null,
  // scripts/build.mjs sets BUILD_TIME once so the client and prerender builds agree.
  builtAt: env.BUILD_TIME || new Date().toISOString(),
};

// Emits dist/version.json so the post-deploy check can confirm which commit is live.
function emitVersionFile(): Plugin {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: `${JSON.stringify({ sha: fullSha, ref: buildInfo.ref, builtAt: buildInfo.builtAt }, null, 2)}\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), emitVersionFile()],
  define: {
    __BUILD_INFO__: JSON.stringify(buildInfo),
  },
});
