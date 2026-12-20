# Stretches

A lightweight guided stretching player for a phone. Pick a routine and it runs every move hands-free: a large figure, the move name, its instructions and a big countdown, with gentle fades and a soft wind sound between moves.

- Plain HTML, CSS and JavaScript. No build step, no framework.
- Routines live in `routines.js`; edit names, copy and timings there.
- Works offline and can be installed to the home screen (PWA).
- Keeps the screen awake during a routine (Screen Wake Lock).

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Hosting

Served as-is by GitHub Pages from the `main` branch root. After changing files, bump `CACHE` in `sw.js` so installed copies pick up the update.
