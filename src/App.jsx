import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const questions = [
    {
      question: "Что такое логотип?",
      options: [
        "a) Цветовая схема бренда",
        "b) Графический символ, представляющий бренд",
        "c) Шрифт бренда",
        "d) Слоган бренда",
      ],
      correct: "b",
    },
    {
      question: 'Что обозначает термин "брендбук"?',
      options: [
        "a) Книга о истории бренда",
        "b) Руководство по использованию визуальной идентичности",
        "c) Список клиентов бренда",
        "d) Финансовый отчет бренда",
      ],
      correct: "b",
    },
    {
      question: "Что такое цветовая палитра бренда?",
      options: [
        "a) Один основной цвет бренда",
        "b) Набор согласованных цветов для использования",
        "c) Градиентные переходы",
        "d) Цвета конкурентов",
      ],
      correct: "b",
    },
    {
      question: "Что называется типографикой бренда?",
      options: [
        "a) Размещение текста на макетах",
        "b) Выбор и использование шрифтов бренда",
        "c) Размер текста в логотипе",
        "d) Цвет текста бренда",
      ],
      correct: "b",
    },
    {
      question: "Что такое ключевой визуал (key visual)?",
      options: [
        "a) Основной логотип",
        "b) Главное визуальное изображение, выражающее суть бренда",
        "c) Фотография основателя",
        "d) Любое изображение на сайте",
      ],
      correct: "b",
    },
    {
      question: 'Что обозначает термин "визуальная идентичность"?',
      options: [
        "a) Только логотип",
        "b) Совокупность визуальных элементов, формирующих образ бренда",
        "c) Название компании",
        "d) Ценовая политика",
      ],
      correct: "b",
    },
    {
      question: "Что такое тон голоса бренда?",
      options: [
        "a) Громкость рекламы",
        "b) Стиль общения бренда с аудиторией",
        "c) Музыкальное сопровождение",
        "d) Цвет фона",
      ],
      correct: "b",
    },
    {
      question: "Что называется иконографией бренда?",
      options: [
        "a) Список иконок для сайта",
        "b) Система графических символов и иконок бренда",
        "c) Религиозные символы",
        "d) Фотографии продуктов",
      ],
      correct: "b",
    },
    {
      question: "Что такое moodboard?",
      options: [
        "a) Доска для заметок",
        "b) Коллаж визуальных референсов для бренда",
        "c) Расписание встреч",
        "d) Счет за услуги",
      ],
      correct: "b",
    },
    {
      question: 'Что обозначает термин "бренд-стратегия"?',
      options: [
        "a) Только визуальные элементы",
        "b) Комплексный план позиционирования бренда на рынке",
        "c) Дизайн визиток",
        "d) Выбор домена",
      ],
      correct: "b",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedOption) => {
    const newAnswers = { ...answers, [currentQuestion]: selectedOption };
    setAnswers(newAnswers);

    if (selectedOption === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>
        Тест по терминологии визуального брендинга
      </h1>

      {!showResults ? (
        <div>
          <div
            style={{
              fontSize: "18px",
              marginBottom: "30px",
              textAlign: "center",
              color: "#666",
            }}
          >
            Вопрос {currentQuestion + 1} из {questions.length}
          </div>

          <div
            style={{
              fontSize: "20px",
              marginBottom: "20px",
              lineHeight: "1.4",
            }}
          >
            {questions[currentQuestion].question}
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option[0])}
                style={{
                  padding: "15px",
                  fontSize: "16px",
                  border: "2px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor:
                    answers[currentQuestion] === option[0]
                      ? "#e3f2fd"
                      : "white",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                disabled={answers[currentQuestion]}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "#333" }}>Результаты теста</h2>
          <div
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              color:
                score >= 8 ? "#4caf50" : score >= 6 ? "#ff9800" : "#f44336",
              margin: "20px 0",
            }}
          >
            {score} / {questions.length}
          </div>
          <div
            style={{ fontSize: "18px", color: "#666", marginBottom: "30px" }}
          >
            {score >= 8 && "Отлично! Вы мастер визуального брендинга!"}
            {score >= 6 && score < 8 && "Хорошо! Есть что изучить."}
            {score < 6 && "Нужно повторить терминологию."}
          </div>
          <button
            onClick={restartTest}
            style={{
              padding: "15px 30px",
              fontSize: "18px",
              backgroundColor: "#2196f3",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Пройти тест заново
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
