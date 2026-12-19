# My Comic Book Collection

A Vue 3 + Vite + TypeScript showcase for a personal comic book collection,
deployed to GitHub Pages via GitHub Actions
(`.github/workflows/deploy.yml`) on every push to `main`.

The home page is a responsive, gallery-style grid of comic covers. Visitors
can search and filter by publisher, series, character, and release decade
(plus sorting), and click a comic for a large-cover detail view with full
metadata. Detail views are linkable via the URL hash, e.g. `#comic=spawn-1`.

> The collection currently uses realistic **mock data with generated
> placeholder covers** (18 issues). See "Adding the real collection" below.

## Adding the real collection

All content lives in one file — no component changes are needed:

1. Edit `src/data/comics.ts`: replace (or extend) the `comics` array,
   keeping the same fields (`title`, `issue`, `series`, `publisher`,
   `characters`, `releaseDate` as `YYYY-MM-DD`, `writer`, `artist`,
   `synopsis`, `condition`, `palette`).
2. For real cover artwork, put images in `public/covers/` and set each
   comic's `coverImage`, e.g. `coverImage: '/covers/spawn-1.jpg'`
   (local paths are automatically prefixed with the GitHub Pages base path;
   external `http(s)://` URLs also work). If `coverImage` is omitted, the
   generated placeholder cover is shown.
3. Filters, search, counts, and the grid update automatically from the data.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

## Deploying to GitHub Pages

1. Push this project to a GitHub repository (branch `main`).
2. In the repository, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
   The workflow builds the app and deploys it; the live URL is shown in the
   workflow run and under **Settings → Pages**.

Notes:

- Project sites are served from `https://<user>.github.io/<repo>/`, so the
  workflow sets `VITE_BASE_PATH=/<repo>/` at build time (and `/` for a
  `<user>.github.io` repository). `vite.config.ts` reads that variable.
- To preview a production build locally at the same path:
  `npm run build` with `VITE_BASE_PATH=/<repo>/` set, then `npm run preview`.
