import React from "react";

function Question({ q, selectedIndex, onSelect }) {
  // q = { id, question, options }
  return (
    <div style={{ marginBottom: 18, padding: 10, border: "1px solid #eee", borderRadius: 6 }}>
      <p style={{ margin: "0 0 8px 0" }}>
        <strong>{q.id}. {q.question}</strong>
      </p>
      <div>
        {q.options.map((opt, idx) => (
          <label key={idx} style={{ display: "block", marginBottom: 6, cursor: "pointer" }}>
            <input
              type="radio"
              name={`q-${q.id}`}
              checked={selectedIndex === idx}
              onChange={() => onSelect(q.id, idx)}
            />{" "}
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export default Question;
