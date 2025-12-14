import React from "react";

interface Props {
  score: number;
  total: number;
  onRestart: () => void;
}

const Result: React.FC<Props> = ({ score, total, onRestart }) => (
  <div className="card">
    <h2>You scored {score} / {total}</h2>
    <button onClick={onRestart}>Restart Quiz</button>
  </div>
);

export default Result;
