import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import questions from "../data/questions";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const navState = location.state;

  if (!navState || !navState.score) {
    // ако няма данни, пренасочи към /quiz
    return (
      <div>
        <p>
          Няма налични резултати. Може би не си попълнил/а теста.{" "}
          <button onClick={() => navigate("/quiz")}>Започни теста</button>
        </p>
      </div>
    );
  }

  const { score, selected } = navState;
  const percent = Math.round((score.correct / score.total) * 100);

  return (
    <div>
      <h2>Резултат</h2>
      <p>Правилни: {score.correct} / {score.total} ({percent}%)</p>

      <h3>Преглед на отговорите</h3>
      <div>
        {questions.map(q => {
          const sel = selected[q.id];
          const isCorrect = sel === q.correctIndex;
          return (
            <div key={q.id} style={{ marginBottom: 12, padding: 8, border: "1px solid #eee", borderRadius: 6 }}>
              <p><strong>{q.id}. {q.question}</strong></p>
              <p>Твоят отговор: {sel !== undefined ? q.options[sel] : <em>Не е отговорено</em>}</p>
              <p>Правилен отговор: {q.options[q.correctIndex]}</p>
              <p style={{ color: isCorrect ? "green" : "red" }}>
                {isCorrect ? "Правилно" : "Грешно"}
              </p>
            </div>
          );
        })}
      </div>

      <button onClick={() => navigate("/quiz")}>Направи теста отново</button>
    </div>
  );
}

export default Result;
