# Biblioteca Particular — Casa dos Gatos e Livros

A Vue 3 + Vite + TypeScript showcase for a personal comic book collection,
deployed to GitHub Pages via GitHub Actions
(`.github/workflows/deploy.yml`) on every push to `main`.

The home page is a responsive list of the library's **title, author and
edition (volume)**, with the row's colour stripe representing its genres.
Visitors can search and filter by publisher, series, type (Mangá, Livro,
Novel) and genre (plus sorting), and click an item for a detail view with its
metadata. Detail views are linkable via the URL hash, e.g.
`#comic=one-piece-1`.

Genres are represented by colours defined in `src/data/genres.ts` (for
example black for horror, red for fiction and blue for magical realism).
The row stripe and detail-view genre chips use each genre's colour, and the
legend lets visitors filter by colour.

## Updating the library data

The real collection lives in `Controle da Biblioteca.csv` (Windows-1252,
`;` separated). `src/data/comics.ts` is generated from it by
`scripts/import-library.mjs`:

1. Edit `Controle da Biblioteca.csv`.
2. If a new series is added, add its genres to `SERIES_GENRES` in
   `scripts/import-library.mjs` (genre ids come from `src/data/genres.ts`).
3. Run `npm run import-library` to regenerate `src/data/comics.ts`.

Filters, search, counts, colour legend, and the list update automatically from
the generated data.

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
