import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  plugins: [{
    name: 'pwa-head',
    apply: 'build',
    transformIndexHtml() {
      return [
        { tag: 'link', attrs: { rel: 'manifest', href: '/manifest.webmanifest' }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'icon', href: '/icons/favicon.svg', type: 'image/svg+xml' }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/icons/icon-192.png' }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#1c5fa6' }, injectTo: 'head' },
        { tag: 'script', attrs: { src: '/register-sw.js', defer: true }, injectTo: 'body' },
      ];
    },
  }],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
  build: {
    rollupOptions: {
      input: {
        install: resolve(import.meta.dirname, 'install.html'),
        login: resolve(import.meta.dirname, 'features/main/index.html'),
        entry: resolve(import.meta.dirname, 'features/main/learning-entry.html'),
        continue: resolve(import.meta.dirname, 'features/main/learning-continue.html'),
        lesson: resolve(import.meta.dirname, 'features/main/lesson-completed.html'),
        lessonContinue: resolve(import.meta.dirname, 'features/main/lesson-completed-continue.html'),
        test: resolve(import.meta.dirname, 'features/main/test-questions.html'),
        testContinue: resolve(import.meta.dirname, 'features/main/test-questions-continue.html'),
        testResult: resolve(import.meta.dirname, 'features/main/test-result.html'),
        testResultContinue: resolve(import.meta.dirname, 'features/main/test-result-continue.html'),
        testResultFailed: resolve(import.meta.dirname, 'features/main/test-result-failed.html'),
        testAnswersFailed: resolve(import.meta.dirname, 'features/main/test-answers-failed.html'),
        testQuestionsRetry: resolve(import.meta.dirname, 'features/main/test-questions-retry.html'),
        testResultPending: resolve(import.meta.dirname, 'features/main/test-result-pending.html'),
        coursePassport: resolve(import.meta.dirname, 'features/main/course-passport.html'),
        coursePassportContinue: resolve(import.meta.dirname, 'features/main/course-passport-continue.html'),
        searchResults: resolve(import.meta.dirname, 'features/main/search-results.html'),
        library: resolve(import.meta.dirname, 'features/main/library.html'),
        materialsAdmin: resolve(import.meta.dirname, 'features/main/materials-admin.html'),
        root: resolve(import.meta.dirname, 'index.html'),
      },
    },
  },
});
