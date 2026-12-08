# THINGS HE KEEPS — 私

An unofficial personal archive published with GitHub Pages.

## Production source of truth

- `index.html`: entry page, soundtrack controls, asset loading and cache version.
- `site.bundle.gz.b64`: base archive data and primary visual styles.
- `book-meta.json`, `film-meta.json`, `music-meta.json`: current structured archive metadata.
- `app.js`: site navigation, language state, book/film pages, THE DRAWER and ARCHIVE DESK.
- `site-notice.js`: temporary, dismissible homepage notice.
- `music.js`: music archive and music detail pages.
- `archive-search.js`: book and film search controls.
- `interaction-effects.js`: visual refinements and interactive random-discovery scene.

The production script load order is defined only in `index.html`. The default language is Simplified Chinese; the language switch is handled by `app.js` and broadcasts `thk:languagechange` for the other modules.

The Pages workflow runs JavaScript syntax checks before deployment. The old standalone preview pages and their duplicate preview script have been retired from the production branch.
