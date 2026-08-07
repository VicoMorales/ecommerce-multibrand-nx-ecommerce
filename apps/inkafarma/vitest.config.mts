import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  root: process.cwd(),
  cacheDir: 'node_modules/.vite/inkafarma',
  resolve: {
    alias: [
      {
        find: '@demo/brand-config/model',
        replacement: resolve(process.cwd(), 'libs/shared/brand-config/src/lib/brand-features.model.ts'),
      },
      {
        find: '@demo/brand-config',
        replacement: resolve(process.cwd(), 'libs/shared/brand-config/src/index.ts'),
      },
    ],
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['apps/inkafarma/src/**/*.spec.ts'],
    reporters: ['default'],
  },
});
