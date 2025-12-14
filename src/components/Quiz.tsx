import React, { useState } from "react";
import Question from "./Question";
import Result from "./Result";

const allQuestions = [
  { question: "What is ありがとう?", options: ["Hello","Thank you","Yes","No"], answer: "Thank you", category: "Greetings" },
  { question: "Good morning in Japanese?", options: ["おはよう","こんばんは","さようなら"], answer: "おはよう", category: "Greetings" },
  { question: "What is 'water' in Japanese?", options: ["Mizu","Ki","Hana","Sakana"], answer: "Mizu", category: "Numbers" },
  { question: "What is 'apple' in Japanese?", options: ["りんご","みかん","ぶどう"], answer: "りんご", category: "Food" },
];

interface QuizProps {
  category: string | null;
}

const Quiz: React.FC<QuizProps> = ({ category }) => {
  const questions = allQuestions.filter((q) => q.category === category);

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (selected: string) => {
    if (selected === questions[current].answer) setScore(score + 1);
    if (current + 1 < questions.length) setCurrent(current + 1);
    else setFinished(true);
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  if (questions.length === 0) {
    return <div className="card">No questions available for this category.</div>;
  }

  return !finished ? (
    <Question question={questions[current]} onAnswer={handleAnswer} />
  ) : (
    <Result score={score} total={questions.length} onRestart={handleRestart} />
  );
};

export default Quiz;
