# Filament / Lab

A responsive, browser-based filament bolometer simulation built with HTML, CSS, and the Canvas 2D API. Launch from the animated main menu, progress through four experiment levels, and adjust the detector drive, radiation input, and filament material to explore a simulated thermal response inside a neon-lit vacuum laboratory.

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

The level selection, instructions, mission HUD, chart, detector controls, mouse/keyboard sensor aiming, scanning beam, pause/resume action, and reset control run entirely in the browser. Audio is synthesized with the Web Audio API, starts muted, and can be muted or unmuted from the main menu or game dashboard. Unmuting enables the ambient music bed, scan hum, detection chimes, EMP discharges, hazard alarms, and victory/defeat cues without loading external audio files.

Campaign unlocks and per-level best scores are saved locally in browser storage. Best scores update as points are earned, survive retries and browser restarts, and appear in level selection and run results.

Level 1, Filament Basics, is a beginner challenge with one target lane, three hidden heat sources, and two pulsing shutters. Lock each source with two successful beats inside wide timing windows; a closed shutter blocks the pulse without erasing lock progress, so wait for its green open phase. Detecting a source awards a base score, accuracy bonuses, and an extra shutter-clearance reward when applicable. Complete the level by detecting all three sources and clearing both shutters to see the animated victory screen and score breakdown.

Level 2, Thermal Drift, unlocks after the first victory and its unlock is saved in browser storage. Its blue-violet dual chamber has two independent scan lanes, four hidden heat sources, and a moving glass anode in each lane; each source requires three accurate beat locks. The faster A/B pulse pattern alternates between lanes; use Up/Down to switch lanes and Left/Right to aim along the selected lane, or aim directly with the mouse. Switching lanes preserves the other lane's lock progress. The live anode temperature readouts turn amber at 450 K and red at 520 K. Keep scanning load under control: only the actively scanned lane heats, inactive anodes cool, and pausing the beam cools both faster. A beam pulse blocked by a cool anode interrupts that lane's lock; hitting an anode at warning temperature or above, or letting either reach 590 K, aborts the run. The defeat screen records recovered data, source progress, and run time, with retry and menu actions. Completing Level 2 grants a 500-point array-clear bonus and unlocks Level 3; the victory screen shows the reward breakdown, and the Level 3 unlock persists across visits. Level 3, EMP Overload, features an intense red-orange reactor, animated electric-blue discharges, and twin advanced vacuum tubes around a high-field chamber. During active simulation, EMP pulses arrive every 15 seconds with a 3-second warning; each pulse locks the most recently used SCAN SWEEP or PAUSE/RESUME switch for 4 seconds, then automatically unlocks it. A live countdown and chamber warning effects show the pulse and unlock timing. Press Space to pause or resume the scan. Google Fonts are loaded remotely; the system font fallbacks work offline.

Level 3, EMP Overload, adds three independently selectable scan channels and five heat targets that move between randomized positions along their lanes. Follow the shifting signatures with the mouse or Left/Right aim controls, cycle channels with Up/Down, and match the rapid 820 ms pulse pattern. Lane indicators preview the active channel sequence; target lock progress survives target movement, while a missed pulse resets progress in the active lane. Three moving glass anodes heat while their lane is scanned, cool when inactive, and show live temperatures; striking an anode at 465 K or above or letting one reach 585 K aborts the run. The sensor begins with a 72% reserve, drains 1.8% per second while scanning, and recharges 1.1% per second when the beam is paused. EMP pulses can still lock the most recently used scan or pause switch, so manage energy and anode temperature between bursts.

Level 4, Tungsten Reactor, unlocks after EMP Overload and is the campaign finale. The beam starts paused so you can choose a channel before the scan. Scan three lanes for six moving heat signatures on a 720 ms rhythm while three moving anodes, 12-second EMP pulses, and a limited sensor reserve compete for attention. Its giant tungsten core warms during active scanning, warns at 1450 K, reaches critical at 1600 K, and fails at 1750 K; pause the beam to cool the core and recharge the sensor. Partial target locks persist while paused, but overheating an anode or striking one at its warning temperature still ends the run. Completing the final scan secures the campaign archive and offers replay, final credits, or return-to-menu actions.

## Project files

- `index.html` — animated main menu, level/instructions views, and instrument dashboard
- `styles.css` — responsive menu, motion-aware screen transitions, glowing controls, and glass/metal environment
- `app.js` — level presets, heat-source rewards, synthesized audio, HUD, and Canvas particle/burst effects

> **Note:** This is an educational simulation, not a calibrated scientific instrument.
