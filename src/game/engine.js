// Pure game logic. Knows nothing about React or the DOM: it works on a plain
// state object in game-area pixel coordinates and is advanced by step().

import {
  BAD_IMAGES,
  BAD_PENALTY,
  CAR,
  GOOD_BONUS,
  GOOD_IMAGES,
  ITEM_SIZE,
  ITEM_SPAWN_Y,
  MAX_FRAME_TIME,
  MIN_ITEM_GAP,
  POPUP_DURATION_MS,
  ROAD_LINE,
  SCORE_PER_SECOND,
  SPEED,
  START_TIME,
} from "./constants.js";

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// The car may not drive above this line, so it always stays in the lower part of the road.
const carMinY = (height) => Math.min(height * CAR.topLimit, height - CAR.height);

function makeRoadLines(height) {
  // Enough lines to cover the road plus one line's height, so wrapping always happens off-screen.
  const count = Math.ceil((height + ROAD_LINE.height) / ROAD_LINE.gap);
  return Array.from({ length: count }, (_, i) => ({ id: i, y: i * ROAD_LINE.gap }));
}

export function createGame(width, height) {
  return {
    width,
    height,
    car: {
      x: (width - CAR.width) / 2,
      y: height - CAR.bottomOffset - CAR.height,
    },
    roadLines: makeRoadLines(height),
    items: [],
    popups: [],
    timeLeft: START_TIME,
    score: 0,
    over: false,
    nextId: 1,
  };
}

export function resizeGame(game, width, height) {
  if (width === game.width && height === game.height) return;
  game.width = width;
  game.height = height;
  game.roadLines = makeRoadLines(height);
  game.car.x = clamp(game.car.x, 0, width - CAR.width);
  game.car.y = clamp(game.car.y, carMinY(height), height - CAR.height);
}

function overlaps(a, b) {
  return !(
    a.y > b.y + b.height ||
    a.y + a.height < b.y ||
    a.x + a.width < b.x ||
    a.x > b.x + b.width
  );
}

function spawnItem(game, kind) {
  const other = game.items.find((item) => item.kind !== kind);
  const maxX = Math.max(0, game.width - ITEM_SIZE);
  let x;
  // Try a few random positions away from the other item; give up gracefully on narrow screens.
  for (let tries = 0; tries < 20; tries++) {
    x = Math.floor(Math.random() * maxX);
    if (!other || Math.abs(x - other.x) >= MIN_ITEM_GAP) break;
  }
  game.items.push({
    id: game.nextId++,
    kind,
    image: pick(kind === "good" ? GOOD_IMAGES : BAD_IMAGES),
    x,
    y: ITEM_SPAWN_Y,
    width: ITEM_SIZE,
    height: ITEM_SIZE,
  });
}

/**
 * Advance the game by `dt` seconds. Mutates `game` in place.
 * `keys` is an object like { ArrowUp: true, ... }; `now` is a timestamp in ms.
 */
export function step(game, dt, keys, now) {
  if (game.over) return;
  dt = Math.min(dt, MAX_FRAME_TIME);
  const distance = SPEED * dt;
  const { width, height, car } = game;

  // Road lines scroll down and wrap back to the top.
  const loopLength = game.roadLines.length * ROAD_LINE.gap;
  for (const line of game.roadLines) {
    line.y += distance;
    if (line.y >= loopLength - ROAD_LINE.height) line.y -= loopLength;
  }

  // Car movement, kept inside the road.
  if (keys.ArrowUp) car.y -= distance;
  if (keys.ArrowDown) car.y += distance;
  if (keys.ArrowLeft) car.x -= distance;
  if (keys.ArrowRight) car.x += distance;
  car.x = clamp(car.x, 0, width - CAR.width);
  car.y = clamp(car.y, carMinY(height), height - CAR.height);

  // One good and one bad item on the road at a time.
  if (!game.items.some((item) => item.kind === "good")) spawnItem(game, "good");
  if (!game.items.some((item) => item.kind === "bad")) spawnItem(game, "bad");

  const carBox = { ...car, width: CAR.width, height: CAR.height };
  game.items = game.items.filter((item) => {
    item.y += distance;
    if (overlaps(carBox, item)) {
      const good = item.kind === "good";
      game.timeLeft += good ? GOOD_BONUS : -BAD_PENALTY;
      game.popups.push({ id: game.nextId++, kind: item.kind, expiresAt: now + POPUP_DURATION_MS });
      return false;
    }
    return item.y < height;
  });

  game.popups = game.popups.filter((popup) => popup.expiresAt > now);

  game.score += SCORE_PER_SECOND * dt;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.over = true;
  }
}
