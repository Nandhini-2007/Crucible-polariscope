# G1112 — Crucible Polariscope

A no-dependency HTML5 Canvas game project.

## Run

Open `index.html` in a modern browser. No build step or external packages are required.

## Phase 01 — Project Setup

- Added the initial game screen and accessible Start button.
- Added a Canvas-rendered foundry title scene.
- Split markup, styling, and game startup logic into `index.html`, `styles.css`, and `game.js`.

The Start button opens the game layout. Interactive gameplay is introduced in later phases.

## Phase 02 — Canvas Layout

- Kept the game world at a 1280×720 Canvas resolution and scaled it responsively.
- Added the main bridge work area, instrument panel, level/status bar, and lower status strip.
- Added a compact layout for narrow screens; interactive controls are intentionally deferred.
