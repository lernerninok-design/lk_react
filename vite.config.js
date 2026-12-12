import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
  build: {
    rollupOptions: {
      input: {
        login: resolve(import.meta.dirname, 'features/main/index.html'),
        entry: resolve(import.meta.dirname, 'features/main/learning-entry.html'),
        continue: resolve(import.meta.dirname, 'features/main/learning-continue.html'),
        lesson: resolve(import.meta.dirname, 'features/main/lesson-completed.html'),
        test: resolve(import.meta.dirname, 'features/main/test-questions.html'),
        testResult: resolve(import.meta.dirname, 'features/main/test-result.html'),
        root: resolve(import.meta.dirname, 'index.html'),
      },
    },
  },
});
