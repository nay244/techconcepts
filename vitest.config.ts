/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// getViteConfig runs Vitest through Astro's own Vite config, so
// import.meta.glob and the React integration behave as they do in the build.
export default getViteConfig({
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.{ts,mjs}'],
    setupFiles: ['./src/test/setup.ts'],
    // The network map's sweeps draw every moment of a lesson: 2 to 8 seconds on an idle machine, minutes on a busy one. The limits are there to end a test that hangs.
    testTimeout: 300_000,
    hookTimeout: 120_000,
  },
});
