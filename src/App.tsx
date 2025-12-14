import React, { useState } from "react";
import Quiz from "./components/Quiz";
import CategoriesPage from "./components/CategorySelect";
import "./App.css";

type Page = "landing" | "categories" | "quiz";

const App: React.FC = () => {
  const [page, setPage] = useState<Page>("landing");
  const [category, setCategory] = useState<string | null>(null);

  const categories = ["Greetings", "Numbers", "Food", "Animals"];

  return (
    <div id="root">
      {/* ✅ Landing Page */}
      {page === "landing" && (
        <>
          <h1>🌸 Nihongo Quiz 🌸</h1>

          <p style={{ color: "#fff", marginTop: "10px", fontSize: "1.1rem" }}>
            Welcome! Click start to choose a category.
          </p>

          <p style={{ fontSize: "0.9rem", color: "#fff", opacity: 0.8 }}>
            Developed by <strong>Charls_The_Great</strong>
          </p>

          <button className="start-button" onClick={() => setPage("categories")}>
            Start
          </button>
        </>
      )}

      {/* ✅ Categories Page */}
      {page === "categories" && (
        <>
          <CategoriesPage
            categories={categories}
            onSelectCategory={setCategory}
            onStartQuiz={() => setPage("quiz")}
            onBack={() => setPage("landing")}
          />
        </>
      )}

      {/* ✅ Quiz Page */}
      {page === "quiz" && (
        <>
          <button className="back-button" onClick={() => setPage("categories")}>
            ← Change Category
          </button>

          <Quiz category={category} />
        </>
      )}
    </div>
  );
};

export default App;
