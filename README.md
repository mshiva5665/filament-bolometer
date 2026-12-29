# Filament / Lab

A responsive, browser-based filament bolometer simulation built with HTML, CSS, and the Canvas 2D API. Adjust the detector drive, radiation input, and filament material to explore a simulated thermal response inside an animated, neon-lit vacuum laboratory.

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

The chart, detector controls, pause/resume action, and reset control run entirely in the browser. Google Fonts are loaded remotely; the system font fallbacks work offline.

## Project files

- `index.html` — instrument dashboard and accessible controls
- `styles.css` — responsive dark laboratory interface and glass/metal environment framing
- `app.js` — simulation readouts, live response chart, and animated vacuum chamber scene

> **Note:** This is an educational simulation, not a calibrated scientific instrument.
