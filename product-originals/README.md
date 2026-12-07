# Product screenshot originals

One PNG per screen. The file name is the key used on the site (see `src/content/product.ts`):
`overview`, `financial-analytics`, `purchases`, `inspections`, `team-and-hours`.

To swap in a new screenshot: replace the file here with the same name, run `npm run images`,
and commit `public/product/` and `src/content/productImages.json`. The Netlify build does not
run this step, it only serves the committed files.

Capture at a 1440 x 900 CSS window with device pixel ratio 2 (2880 x 1800), body text at least
14 CSS px, synthetic data only, "Sample data" label visible. The script never upscales: a smaller
original just gets fewer sizes, and `npm run images` prints a warning below 2x.
