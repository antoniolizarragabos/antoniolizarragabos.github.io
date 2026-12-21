# The Tribe Studio website

Static site served by GitHub Pages. Everything is in `index.html`; images are in `assets/`.

## Editing styles

The page uses Tailwind CSS, compiled ahead of time into `assets/site.css`.
After changing classes in `index.html` (or styles in `src/input.css`), rebuild it:

```sh
npm install
npm run build
```

Commit the updated `assets/site.css` along with your change.

## Editing text

English and Spanish text lives in the `I18N` object at the bottom of `index.html`.
Opening hours for each shop are in the `data-hours` attribute on each location card
(0 = Sunday … 6 = Saturday), plus the summary in the footer and the Google data block
in the `<head>`.
