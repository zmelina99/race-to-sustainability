import { useState } from "react";
import Game from "./components/Game.jsx";
import StartScreen from "./components/StartScreen.jsx";
import { asset } from "./game/constants.js";

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [finalScore, setFinalScore] = useState(null);
  const [round, setRound] = useState(0); // changing the key remounts Game with a fresh state

  const start = () => {
    setRound((r) => r + 1);
    setPlaying(true);
  };

  const handleGameOver = (score) => {
    setFinalScore(score);
    setPlaying(false);
  };

  return (
    <div className="carGame" style={{ backgroundImage: `url(${asset("background.png")})` }}>
      <Game key={round} running={playing} onGameOver={handleGameOver} />
      {!playing && <StartScreen finalScore={finalScore} onStart={start} />}
    </div>
  );
}
