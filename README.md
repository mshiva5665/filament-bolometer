# Filament / Lab

A responsive, browser-based filament bolometer simulation built with HTML, CSS, and the Canvas 2D API. Launch from the animated main menu, choose one of three experiment levels, and adjust the detector drive, radiation input, and filament material to explore a simulated thermal response inside a neon-lit vacuum laboratory.

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

The level selection, instructions, ambient sound toggle, mission HUD, chart, detector controls, mouse/keyboard sensor aiming, scanning beam, pause/resume action, and reset control run entirely in the browser. Level 1, Filament Basics, is a calm beginner tutorial: move along one target lane and hold on each of three hidden heat sources for two slow beats inside wide timing windows. Accuracy grades award score bonuses and glowing detection effects. Use the chamber's timing bar to follow each pulse and monitor your timer and sensor energy in the HUD. Focus the chamber and use WASD or arrow keys to aim; press Space to pause or resume the scan. Ambient sound begins only when enabled. Google Fonts are loaded remotely; the system font fallbacks work offline.

## Project files

- `index.html` — animated main menu, level/instructions views, and instrument dashboard
- `styles.css` — responsive menu, glowing controls, dark dashboard, and glass/metal environment
- `app.js` — level presets, heat-source lock/rewards, ambient audio, HUD, and Canvas scenes

> **Note:** This is an educational simulation, not a calibrated scientific instrument.
