export interface Question {
    id: number;
    question: string;
    options: string[];
    answer: string;
  }
  
  export const questions: Question[] = [
    {
      id: 1,
      question: "What is the meaning of ありがとう?",
      options: ["Hello", "Thank you", "Goodbye", "Yes"],
      answer: "Thank you",
    },
    {
      id: 2,
      question: "What is the Japanese word for 'water'?",
      options: ["Mizu", "Sakana", "Ki", "Hana"],
      answer: "Mizu",
    },
  ];
  