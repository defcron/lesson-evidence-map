# Lesson Evidence Map

A browser-based formative activity for connecting evidence cards to claims. Teachers can edit and share an activity as JSON. No account, analytics or server-side grading is required.

Live demo: https://lesson-evidence-map.pages.dev/

## Run locally

Run `node --test core.test.mjs`, then `python3 -m http.server 8765` and open `http://localhost:8765`. The example uses synthetic rainfall observations.

## Activity format

The JSON has a title, prompt, claims with unique IDs and text, and evidence cards with unique IDs, text and a claim ID. Load activity validates references before replacing the current activity. The activity key is visible in the editor, so this is practice material rather than a secure assessment. Results stay in the browser tab.

## Publish

Run `node build.mjs` to copy the browser files into `public/`. Serve that directory with any static host. No external dependencies are required.
