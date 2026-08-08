import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  root: process.cwd(),
  cacheDir: 'node_modules/.vite/mifarma',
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
      {
        find: '@demo/mifarma/new-checkout-flow',
        replacement: resolve(process.cwd(), 'libs/mifarma/new-checkout-flow/src/index.ts'),
      },
      {
        find: '@demo/mifarma/wallet-benefit-checkout',
        replacement: resolve(process.cwd(), 'libs/mifarma/wallet-benefit-checkout/src/index.ts'),
      },
    ],
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['apps/mifarma/src/**/*.spec.ts'],
    reporters: ['default'],
  },
});
