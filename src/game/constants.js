// All speeds are per second, so the game runs the same at 60Hz, 120Hz, etc.
// (The old version moved 6px and scored 1 point per frame, which is 360px/s and 60 points/s at 60fps.)

export const START_TIME = 60; // seconds
export const GOOD_BONUS = 5; // seconds added when hitting a sustainable energy source
export const BAD_PENALTY = 10; // seconds lost when hitting a fossil fuel

export const SPEED = 360; // px per second, for both the road and the car
export const SCORE_PER_SECOND = 60;
export const MAX_FRAME_TIME = 0.05; // clamp long frames (e.g. after switching tabs) to 50ms

// topLimit: the highest the car can drive, as a fraction of the road's height (0.5 = the lower half only).
export const CAR = { width: 180, height: 150, bottomOffset: 120, topLimit: 0.5 };

export const ITEM_SIZE = 80;
export const ITEM_SPAWN_Y = -350; // items start above the visible road
export const MIN_ITEM_GAP = 100; // keep good and bad items from spawning on top of each other

export const ROAD_LINE = { width: 10, height: 100, gap: 150 };

export const POPUP_DURATION_MS = 1000;

export const GOOD_IMAGES = ["battery.png", "windmill.png", "chargingStation.png"];
export const BAD_IMAGES = ["oil.png", "petrol.png", "coal.png"];

export const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;
