import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Values Vercel sets during its build. Missing locally, so /status shows "local".
const buildInfo = {
  sha: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
  message: process.env.VERCEL_GIT_COMMIT_MESSAGE ?? null,
  ref: process.env.VERCEL_GIT_COMMIT_REF ?? null,
  builtAt: new Date().toISOString(),
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD_INFO__: JSON.stringify(buildInfo),
  },
});
