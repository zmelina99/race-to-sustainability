# Race to Sustainability

A car racing game: steer with the arrow keys, collect sustainable energy sources (+5 seconds) and avoid fossil fuels (−10 seconds) before the clock runs out.

Built with React and Vite.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist/` that you can host anywhere.

## Project layout

- `src/game/engine.js`: the game rules (movement, spawning, collisions, timer), with no React code in it
- `src/game/constants.js`: speeds, sizes, time bonuses and item images
- `src/hooks/`: the animation loop and arrow-key tracking
- `src/components/`: `Game` (draws the road), `Hud` (score and time), `StartScreen`
- `public/assets/`: images
