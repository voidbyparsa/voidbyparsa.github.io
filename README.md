# VOID — Parsa Solhjoo

English portfolio hosted directly on [GitHub Pages](https://voidbyparsa.github.io/).

The previous single-page iframe has been replaced by the published portfolio: 34 English pages and 703 local assets, including the original images, fonts, custom components, animation runtime, page transitions, gallery filters, and photo lightbox. The original published HTML, CSS, and JavaScript are retained to preserve the design and behavior.

## Preview and verify

Requires Node.js 20 or later. No package installation or build is needed.

```sh
npm start
npm run check
```

Preview: http://127.0.0.1:4173

GitHub Pages serves the repository root. `.nojekyll` ensures the original asset filenames are served directly. Individual routes contain their own `index.html`; `404.html` preserves the custom not-found experience.

The existing separate `voidbyparsa/scan` Pages project takes precedence at `/scan/`. The migrated scan page is also available at [scan.html](https://voidbyparsa.github.io/scan.html). Updating the separate entry repository requires additional GitHub write access; its prepared redirect could not be published because GitHub returned 403. The scan content and assets are fully included here.

## Structure

- `index.html` and route folders: complete pages, styles, and initial animation data.
- `assets/`: locally hosted images, fonts, and compiled JavaScript modules.
- `docs/asset-manifest.json`: original asset URLs, source checksums, local checksums, and page inventory.
- `docs/DESIGN.md`: captured visual system and preservation notes.

This is a self-hosted copy of the published website, not the editable Framer project. It does not synchronize with later Framer edits. External social/contact links and the original shop interactions are preserved. The original shop reports a missing shop URL/access token; checkout remains unconfigured, as it was on the original site.

Migration changes are limited to local asset URLs, GitHub Pages routing, canonical/search URLs, English-only locale configuration, and removal of hosting analytics/editor preload instrumentation. Animation timings, shaders, easing, component behavior, styling, and artwork remain from the published site.
