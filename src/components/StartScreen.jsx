import { BAD_PENALTY, GOOD_BONUS } from "../game/constants.js";

/** The overlay shown before the first game and after each game over. */
export default function StartScreen({ finalScore, onStart }) {
  const isGameOver = finalScore !== null;

  return (
    <button type="button" className="startScreen" onClick={onStart} autoFocus>
      {isGameOver ? (
        <>
          Game Over
          <br />
          Your final score is {finalScore}
          <br />
          Press here to restart the game.
        </>
      ) : (
        <>
          Press here to start
          <br />
          Use Arrow keys to move
          <br />
          If you hit sustainable energy resources you will get {GOOD_BONUS} extra seconds to play
          <br />
          If you hit fossil fuels you will lose {BAD_PENALTY} seconds
        </>
      )}
    </button>
  );
}
