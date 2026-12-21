import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  {
    question: "Ποιο είναι το μεγαλύτερο τρωκτικό στον κόσμο;",
    answers: ["Ο κάστορας", "Το καπιμπάρα", "Ο σκαντζόχοιρος", "Η μαρμότα"],
    correct: "Το καπιμπάρα",
  },
  {
    question: "Ποιο είναι το μεγαλύτερο ζώο στον κόσμο;",
    answers: [
      "Η μπλε φάλαινα",
      "Ο ελέφαντας",
      "Ο λευκός καρχαρίας",
      "Το καβούρι",
    ],
    correct: "Η μπλε φάλαινα",
  },
  {
    question: "Ποια είναι η πρωτεύουσα της Ελλάδας;",
    answers: ["Αθήνα", "Πάτρα", "Κρήτη", "Αλεξανδρούπολη"],
    correct: "Αθήνα",
  },
];

function AnswerButton({ text, onAnswer, selected }) {
  return (
    <button onClick={onAnswer} disabled={selected}>
      {text}
    </button>
  );
}

function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    document.title = "Quiz Γνώσεων";
  }, []);

  const currentQuestion = questions[index];

  function handleAnswer(selectedAnswer) {
    setAnswer(selectedAnswer);

    if (selectedAnswer === currentQuestion.correct) {
      setScore((prevScore) => prevScore + 1);
    }
  }

  function nextQuestion() {
    if (index < questions.length - 1) {
      setIndex((prevIndex) => prevIndex + 1);
      setAnswer("");
    } else {
      setFinished(true);
    }
  }

  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setAnswer("");
    setFinished(false);
  }

  if (finished) {
    return (
      <div>
        <h1>Το Quiz ολοκληρώθηκε!</h1>
        <p>
          Το σκορ σου είναι: {score}/{questions.length}
        </p>
        <button onClick={restartQuiz}>Παίξε ξανά</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Quiz Γνώσεων</h1>

      <p>
        Ερώτηση {index + 1} από {questions.length}
      </p>

      <h2>{currentQuestion.question}</h2>

      {currentQuestion.answers.map((item) => (
        <AnswerButton
          key={item}
          text={item}
          selected={answer !== ""}
          onAnswer={() => handleAnswer(item)}
        />
      ))}

      {answer !== "" && (
        <div>
          <p>
            {answer === currentQuestion.correct
              ? "Σωστή απάντηση!"
              : `Λάθος! Η σωστή απάντηση είναι: ${currentQuestion.correct}`}
          </p>

          <button onClick={nextQuestion}>
            {index < questions.length - 1
              ? "Επόμενη ερώτηση"
              : "Δες το αποτέλεσμα"}
          </button>
        </div>
      )}

      <p>Σκορ: {score}</p>
    </div>
  );
}

export default App;