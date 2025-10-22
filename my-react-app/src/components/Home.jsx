import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section style={{ textAlign: "center" }}>
      <h1>Добре дошъл в React Quiz</h1>
      <p>Отговори на всички въпроси и виж резултата си.</p>
      <Link
        to="/quiz"
        style={{
          display: "inline-block",
          marginTop: 16,
          padding: "10px 16px",
          borderRadius: 8,
          border: "1px solid #2563eb",
          textDecoration: "none"
        }}
      >
        Започни теста
      </Link>
    </section>
  );
}
