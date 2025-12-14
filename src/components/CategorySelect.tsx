import React from "react";
import "../App.css";

interface CategoriesPageProps {
  categories: string[];
  onSelectCategory: (category: string) => void;
  onStartQuiz: () => void;
  onBack: () => void;
}

const CategoriesPage: React.FC<CategoriesPageProps> = ({
  categories,
  onSelectCategory,
  onStartQuiz,
  onBack,
}) => {
  return (
    <div className="card">
      <h2>Select a category:</h2>

      <div className="category-list">
        {categories.map((cat) => (
          <button
            key={cat}
            className="category-button"
            onClick={() => {
              onSelectCategory(cat);
              onStartQuiz();
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <button className="back-button" onClick={onBack}>
        ← Back
      </button>
    </div>
  );
};

export default CategoriesPage;
