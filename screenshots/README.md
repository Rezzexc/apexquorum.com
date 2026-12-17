# Product walkthrough

Place a redacted PNG, JPEG, WebP or AVIF here. Use a short ASCII filename without spaces.
Copy the commented example inside the array in [screenshots.js](../screenshots.js).
Set the screen name, filename, question, action and optional evidence check. English is the fallback for Ukrainian.
Commit both files. The homepage and Console display each screen beside its evidence notes in array order.
Run `node render.mjs` and include the updated HTML to refresh cached files. Missing images do not reserve space.

For changes to static page text edit render.mjs, run `node render.mjs` in the root and commit the generated HTML with the source.
