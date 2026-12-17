# game-of-life

Conway's Game of Life running in the browser on an HTML canvas. No dependencies or build step.

## Run it

Open `index.html` in a browser. To host it, turn on GitHub Pages for this repo (Settings → Pages → Deploy from branch `main`).

## Controls

- **Play / Pause** (or Space): run the simulation
- **Step** (or S): advance one generation
- **Random / Clear**: reset the board
- **Insert pattern**: drop a glider, blinker, pulsar or glider gun in the middle
- **Speed**: generations per second
- **Wrap edges**: cells at one edge touch the opposite edge
- Click or drag on the board to draw or erase cells

## Rules

A live cell with 2 or 3 live neighbors stays alive. A dead cell with exactly 3 live neighbors comes alive. Every other cell dies or stays dead.

## Tests

The game logic lives in `life.js` and is tested with Node's built-in test runner:

```bash
npm test
```
