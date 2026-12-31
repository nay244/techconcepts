# Deploying TechConcepts to a Cloudflare preview

TechConcepts is a fully static site: `npm run build` writes everything to `dist/`, and there is no server code. Its last step checks the built pages against their size budgets, so a page over budget fails the build and is never deployed. `main` is served at `techconcepts.app` and at the site's workers.dev address.

## Which Cloudflare product, and why

**Choice: Cloudflare Workers with static assets** (no Worker code, just the `dist/` files).

- Cloudflare's current Astro guide, [Deploy an Astro site on Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/), is written for Workers and shows a static site as a `wrangler.jsonc` with only an `assets` block. Its Pages guide ([Deploy an Astro site on Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)) still exists and is not marked deprecated, but the Workers guide is the one Cloudflare's Astro documentation leads with, so a new site starts there.
- The settings live in the repository (`wrangler.jsonc`), so the dashboard needs very little.
- Astro's Cloudflare adapter is not needed for a static site.

Facts from the docs that matter here:

- **The 404 page.** `"not_found_handling": "404-page"` makes Workers serve the nearest `404.html` with a 404 status when no file matches ([static site generation](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)). Astro builds `src/pages/404.astro` to `dist/404.html`, so unknown addresses show the TechConcepts 404 page.
- **Addresses without a trailing slash.** The site links to `/networking/dhcp`, not `/networking/dhcp/`. With Workers' default (`auto-trailing-slash`), every such link would first redirect to the slash form. `"html_handling": "drop-trailing-slash"` serves the slash-less address directly, and the slash form redirects (307) to it ([HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)). Each page's `og:url` uses the same slash-less form.
- **Caching.** Workers sends `Cache-Control: public, max-age=0, must-revalidate` by default, so browsers re-check every file on every page view. `public/_headers` (copied to `dist/_headers`; Cloudflare reads it and does not serve it) lets browsers keep everything under `/_astro/` for a year, because those file names change whenever their content does ([headers](https://developers.cloudflare.com/workers/static-assets/headers/)). Pages, the favicon and the share image keep the default.
- **Search engines.** `public/_headers` also sends `X-Robots-Tag: noindex` on every `workers.dev` address, the form Cloudflare's headers page gives for keeping those addresses out of search results. The rule names the host, so pages served from `techconcepts.app` will not carry it. Each page's canonical link already names `techconcepts.app`, which is right once the domain is connected and has no effect on a page that is not indexed.
- **Node version.** The docs ask for Node 22.12 or newer for Astro 6 and 7. The repository has a `.node-version` file containing `24`. The Workers Builds documentation ([configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)) does not say whether it reads that file, so as a precaution set the build variable `NODE_VERSION=24` (step 2 below). It is harmless if the file is read anyway.
- **Analytics.** Cloudflare's [Web Analytics page](https://developers.cloudflare.com/web-analytics/get-started/) documents automatic enabling for **Pages** projects (Metrics, then Enable) and for sites proxied through Cloudflare. It does not document it for a Workers project. So the site includes its own switch: if the build variable `PUBLIC_CF_WEB_ANALYTICS_TOKEN` is set, every page gets Cloudflare's cookieless beacon (`static.cloudflareinsights.com/beacon.min.js`), and the About page says so. If a dashboard toggle ever turns analytics on automatically for this project, the token is redundant: leave it unset so the page is not counted twice and the About page makes no analytics claim.

## Steps for the owner

You do these once. Nothing here needs a password pasted into any tool; you sign in to GitHub and Cloudflare yourself.

1. **Put the code on GitHub.** Create a new GitHub repository (private is fine) and push `main` to it. Cloudflare builds from `main`. Work happens on other branches and is merged into `main` only with your OK (your assistant will arrange that with you).
2. **Create the Cloudflare project.** In the Cloudflare dashboard open **Workers & Pages**, choose **Create application**, then **Import a repository** (connect GitHub when asked), and pick the repository. Use these settings:
   - Project name: `techconcepts` (it must match `name` in `wrangler.jsonc`)
   - Production branch: `main`
   - Build command: `npm run build` (it type-checks, builds, then checks the size budgets; a breach stops the deploy)
   - Deploy command: `npm run deploy` (it runs the `wrangler` pinned in `package.json`, which Workers Builds installs with the other dependencies; the dashboard's default `npx wrangler deploy` would also use that local copy)
   - Root directory: leave empty
   - Build variable: `NODE_VERSION` = `24`
   - Branches other than `main` (for example a pull request's branch) use the dashboard's default non-production deploy command, `npx wrangler preview`. It makes a separate Preview, so production is untouched. The command refuses to run unless `wrangler.jsonc` has a `previews` block; the empty block there is that block.

   Save and deploy. Cloudflare gives the site a preview address ending in `.workers.dev`. Send that address to your assistant.
3. **Optional: turn on page-view counting.** In the dashboard open **Web Analytics**, choose **Add a site**, enter the preview hostname, and finish. Then open **Manage site** and copy the **token** from the snippet it shows (the value after `"token":`). Back in your Worker, go to **Settings**, then **Build**, then **Variables and secrets**, and add `PUBLIC_CF_WEB_ANALYTICS_TOKEN` with that token. Redeploy. The token is a public identifier, not a secret, but keep it out of the repository. Skip this step if you do not want analytics yet; the site works the same without it.
4. **The domain.** `techconcepts.app` is registered with Cloudflare, in the same account. `wrangler.jsonc` names it as a [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), so a deploy of `main` makes its DNS record and certificate. If a deploy fails on that step, add it by hand: the Worker's **Settings**, **Domains & Routes**, **Add**, **Custom Domain**. `workers_dev` keeps the workers.dev address on. `www.techconcepts.app` is not set up.

## What to check on the preview

- The `https://` address loads Home, `/tracks` (and `/how-the-internet-works` and `/networking`, which redirect to its two parts), one lesson from each track, `/about`, and a made-up address such as `/nothing-here` shows the 404 page.
- Each lesson steps through Overview, Watch, Learn and Practice, and Play runs its Watch steps.
- On a phone-sized screen every page loads and scrolls, and a lesson fits one screen: the scene on top, then the Explain, Steps and Log tabs, with Back, Play and Next at the foot.
- The browser console shows no errors.
- If you set the analytics token: the About page has the sentence about privacy-friendly page-view counts. If you did not, it does not.
