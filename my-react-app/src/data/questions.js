// Всяко entry: { id, question, options: [..], correctIndex }
const questions = [
  {
    id: 1,
    question: "Коя е столицата на България?",
    options: ["Пловдив", "Бургас", "София", "Варна"],
    correctIndex: 2
  },
  {
    id: 2,
    question: "Кой език се използва за стилизиране на уеб страници?",
    options: ["HTML", "CSS", "SQL", "Python"],
    correctIndex: 1
  },
  {
    id: 3,
    question: "Какво означава JSX в React?",
    options: [
      "Java Syntax XML",
      "JavaScript XML",
      "JSON eXtension",
      "JavaScript XHR"
    ],
    correctIndex: 1
  },
  {
    id: 4,
    question: "Кой hook се използва за състояние в React?",
    options: ["useProps", "useEffect", "useState", "useMemo"],
    correctIndex: 2
  },
  {
    id: 5,
    question: "Кой компонент в React Router дефинира колекция от маршрути?",
    options: ["<Route>", "<Switch>", "<Routes>", "<Link>"],
    correctIndex: 2
  }
];

export default questions;
