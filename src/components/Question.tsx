import React from "react";

interface Props {
  question: { question: string; options: string[]; answer: string };
  onAnswer: (selected: string) => void;
}

const Question: React.FC<Props> = ({ question, onAnswer }) => (
  <div className="card">
    <h2>{question.question}</h2>

    {question.options.map((opt) => (
      <button key={opt} onClick={() => onAnswer(opt)}>
        {opt}
      </button>
    ))}
  </div>
);

export default Question;
