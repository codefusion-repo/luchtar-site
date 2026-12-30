# Luchtar by CodeFusion

Static Astro site for Luchtar. English is at `/` and Spanish at `/es/`. The routes share the landing and layout, with typed copy in `src/site.ts`.

Use Node 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run smoke
```

The product README is the only user guide. Both languages link to its sections. Show the exact registration and launch commands in both quick starts. Keep the full procedure in the guide. Before changing those links, run `npm run smoke -- /path/to/project-os-v3/README.md` against the target guide after building. Merge guide changes before releasing site links. No build or browser requests to GitHub are needed for the page content.

`npm run preview` serves the local build. Netlify is configured to build and serve `dist/`. The site has no server runtime.

Space Grotesk and IBM Plex Mono are self-hosted via Fontsource under the SIL Open Font License 1.1. The distributed notices are in [public/licenses](public/licenses). The V6 brand assets are in [public/brand](public/brand).

The website code is [Apache-2.0](LICENSE). That license does not grant trademark rights.
