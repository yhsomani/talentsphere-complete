import { defineConfig } from 'vitest/config';
import { TEST_TOKEN_SECRET } from './test-secrets.mjs';

export default defineConfig({
  test: {
    // Tests import the domain package from source (../../packages/domain/src) while
    // the API imports the built package, so two copies of auth.ts are loaded in the
    // same process. Both read TOKEN_SECRET, so pinning it keeps them in agreement.
    env: {
      TOKEN_SECRET: TEST_TOKEN_SECRET,
      // Phase 1: the suite runs on the explicit non-durable backend; pg-backed
      // tests opt in with STORAGE:'pg' (see tests/integration/storage-boot.test.ts).
      STORAGE: 'memory',
      // Speed only: production hashes at 210k PBKDF2 iterations (OWASP); the
      // suite registers hundreds of users. Stored hashes carry their own count.
      PASSWORD_PBKDF2_ITERATIONS: '10000',
    },
    include: [
      'tests/unit/**/*.test.ts',
      'tests/integration/**/*.test.ts',
      'tests/security/**/*.test.ts',
    ],
    // `pnpm test:coverage` (GAP-082). A report, not a gate: no target is ratified.
    coverage: {
      provider: 'v8',
      include: ['apps/api/src/**/*.ts', 'apps/worker/src/**/*.ts', 'packages/*/src/**/*.ts'],
      reporter: ['text-summary', 'json-summary', 'html'],
      reportsDirectory: 'coverage',
    },
    exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**', '.turbo/**'],
  },
});
