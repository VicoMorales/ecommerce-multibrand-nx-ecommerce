import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  cacheDir: 'node_modules/.vite/brand-config',
  test: {
    globals: true,
    environment: 'node',
    include: ['libs/shared/brand-config/src/**/*.spec.ts'],
    reporters: ['default'],
  },
});

