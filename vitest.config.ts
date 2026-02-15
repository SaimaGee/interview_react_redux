import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',  // This is crucial - tells Vitest to use browser-like environment
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});