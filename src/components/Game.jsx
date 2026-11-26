import { useLayoutEffect, useRef, useState } from "react";
import { CAR, asset } from "../game/constants.js";
import { createGame, resizeGame, step } from "../game/engine.js";
import { useGameLoop } from "../hooks/useGameLoop.js";
import { useKeyboard } from "../hooks/useKeyboard.js";
import Hud from "./Hud.jsx";

const POPUP_IMAGES = { good: "plus5.png", bad: "minus10.png" };

/**
 * Owns the game state (in a ref, mutated by the engine each frame) and draws it.
 * A frame counter in React state triggers a re-render after each step.
 */
export default function Game({ running, onGameOver }) {
  const areaRef = useRef(null);
  const gameRef = useRef(null);
  const keys = useKeyboard();
  const [, setFrame] = useState(0);
  const redraw = () => setFrame((f) => f + 1);

  // Create the game once we know the road's size, and keep that size up to date.
  useLayoutEffect(() => {
    // The road can briefly measure 0x0 before styles apply, so only create the game once it has a size.
    const el = areaRef.current;
    const syncSize = () => {
      const { clientWidth: width, clientHeight: height } = el;
      if (!width || !height) return;
      if (gameRef.current) resizeGame(gameRef.current, width, height);
      else gameRef.current = createGame(width, height);
      redraw();
    };
    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGameLoop((dt, now) => {
    const game = gameRef.current;
    if (!game || game.over) return;
    step(game, dt, keys.current, now);
    redraw();
    if (game.over) onGameOver(Math.floor(game.score));
  }, running);

  const game = gameRef.current;

  return (
    <>
      <Hud score={game ? Math.floor(game.score) : 0} time={game ? Math.ceil(game.timeLeft) : 0} />
      <div className="gameArea" ref={areaRef}>
        {game && (
          <>
            {game.roadLines.map((line) => (
              <div key={line.id} className="roadLine" style={{ top: line.y }} />
            ))}
            {game.items.map((item) => (
              <div
                key={item.id}
                className="item"
                style={{
                  left: item.x,
                  top: item.y,
                  width: item.width,
                  height: item.height,
                  backgroundImage: `url(${asset(item.image)})`,
                }}
              />
            ))}
            <div
              className="car"
              style={{
                left: game.car.x,
                top: game.car.y,
                width: CAR.width,
                height: CAR.height,
                backgroundImage: `url(${asset("car.png")})`,
              }}
            />
            {game.popups.map((popup) => (
              <img
                key={popup.id}
                className="popup"
                src={asset(POPUP_IMAGES[popup.kind])}
                alt={popup.kind === "good" ? "+5 seconds" : "-10 seconds"}
              />
            ))}
          </>
        )}
      </div>
    </>
  );
}
