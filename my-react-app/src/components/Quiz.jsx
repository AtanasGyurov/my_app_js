import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import Question from "./Question";

function Quiz() {
  // selected: { [questionId]: selectedIndex }
  const [selected, setSelected] = useState({});
  const navigate = useNavigate();

  // при избор
  const handleSelect = (questionId, optionIndex) => {
    setSelected(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  // проверка и навигация към резултат
  const handleSubmit = (e) => {
    e.preventDefault();

    // изчисляване на резултата
    let correct = 0;
    questions.forEach(q => {
      const sel = selected[q.id];
      if (sel !== undefined && sel === q.correctIndex) correct++;
    });

    const total = questions.length;
    const score = { correct, total };

    // навигирай към /result и предай score чрез state
    navigate("/result", { state: { score, selected } });
  };

  // валидация - не позволявай изпращане ако не са отговорени всички
  const allAnswered = questions.every(q => selected[q.id] !== undefined);

  return (
    <div>
      <h2>Тест</h2>
      <form onSubmit={handleSubmit}>
        {questions.map(q => (
          <Question
            key={q.id}
            q={q}
            selectedIndex={selected[q.id]}
            onSelect={handleSelect}
          />
        ))}

        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={!allAnswered}>
            Провери отговорите
          </button>
          {!allAnswered && (
            <p style={{ color: "red" }}>
              Отговори на всички въпроси, за да изпратиш теста.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default Quiz;
