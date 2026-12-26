// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// @ts-expect-error - no @types/node in this project; the config runs under node
import { execSync } from 'node:child_process';

// One stamp for the whole build: the commit it is made from, else the build's time when git is not there.
const buildStamp = (() => {
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return new Date().toISOString();
  }
})();

// https://astro.build/config
export default defineConfig({
  site: 'https://techconcepts.app',
  integrations: [react()],
  vite: { define: { __BUILD_STAMP__: JSON.stringify(buildStamp) } },
  // The two track pages are parts of the Lessons page, /tracks. How the Internet Works was lesson 1 of Networking before
  // it became its own track (2026-11-08), so that address goes straight to the part too, in one hop.
  redirects: {
    '/how-the-internet-works': '/tracks#how-the-internet-works',
    '/networking': '/tracks#networking',
    '/networking/how-the-internet-works': '/tracks#how-the-internet-works',
  },
});
