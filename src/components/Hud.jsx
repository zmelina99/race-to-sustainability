export default function Hud({ score, time }) {
  return (
    <div className="hud">
      <div className="hudBox">Score: {score}</div>
      <div className="hudBox">Time: {time}</div>
    </div>
  );
}
