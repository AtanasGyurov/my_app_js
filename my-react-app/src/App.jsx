import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }}>
      <nav
        style={{
          display: "flex",
          gap: 16,
          padding: 16,
          borderBottom: "1px solid #e5e7eb",
          position: "sticky",
          top: 0,
          background: "white",
          zIndex: 10
        }}
      >
        <Link to="/">Начало</Link>
        <Link to="/quiz">Тест</Link>
        <Link to="/result">Резултат</Link>
      </nav>

      <main style={{ padding: 16, maxWidth: 800, margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </main>
    </div>
  );
}
