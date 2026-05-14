import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import "./DashboardPage.css";
import "./QuizPage.css";

function QuizPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const questions = [
    {
      number: 4,
      prompt:
        "How would you approach a high-stakes negotiation where stakeholders have conflicting interests?",
      options: [
        {
          key: "A",
          text: "Focus solely on the most powerful stakeholder's needs to ensure quick consensus."
        },
        {
          key: "B",
          text: "Identify shared goals and facilitate a collaborative environment to find a mutually beneficial solution.",
          selected: true
        },
        {
          key: "C",
          text: "Delegate the negotiation to a neutral third party to avoid personal conflict."
        },
        {
          key: "D",
          text: "Wait for the conflict to resolve naturally before taking a definitive stance."
        }
      ]
    },
    {
      number: 5,
      prompt:
        "Which strategy best strengthens executive presence during high-pressure board presentations?",
      options: [
        {
          key: "A",
          text: "Use dense slide content so every detail is covered in one pass."
        },
        {
          key: "B",
          text: "Avoid audience questions until after the meeting to save time."
        },
        {
          key: "C",
          text: "Lead with a clear narrative, pause intentionally, and reinforce key takeaways with confidence.",
          selected: true
        },
        {
          key: "D",
          text: "Rely entirely on scripted notes to avoid missing information."
        }
      ]
    }
  ];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const completion = Math.round((currentQuestion.number / 10) * 100);

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      navigate("/quiz/result");
      return;
    }

    setCurrentQuestionIndex((prev) =>
      prev + 1 >= questions.length ? 0 : prev + 1
    );
  };

  const handlePreviousQuestion = () => {
    setCurrentQuestionIndex((prev) =>
      prev - 1 < 0 ? questions.length - 1 : prev - 1
    );
  };

  return (
    <main className="dashboard-page">
      <Sidebar
        activeItem="courses"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {isSidebarOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      ) : null}

      <section className="dashboard-main quiz-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="quiz-shell">
          <p className="quiz-course">Mastering Executive Presence</p>
          <h1>Module 3: Strategic Influence</h1>

          <div className="quiz-progress-wrap">
            <div className="quiz-progress-bar">
              <span style={{ width: `${completion}%` }} />
            </div>
            <p>
              Question {currentQuestion.number} of 10 • {completion}% Completed
            </p>
          </div>

          <section className="quiz-grid">
            <article className="question-card">
              <span className="question-pill">
                QUESTION {String(currentQuestion.number).padStart(2, "0")}
              </span>
              <h2>{currentQuestion.prompt}</h2>

              <div className="answers">
                {currentQuestion.options.map((option) => (
                  <button
                    type="button"
                    key={option.key}
                    className={`answer ${option.selected ? "selected" : ""}`}
                  >
                    <span className="letter">{option.key}</span>
                    <span className="answer-text">{option.text}</span>
                    {option.selected ? <span className="tick">✓</span> : null}
                  </button>
                ))}
              </div>
            </article>

            <aside className="quiz-sidebar">
              <div className="navigator-card">
                <h3>Question Navigator</h3>
                <div className="nav-grid">
                  {Array.from({ length: 10 }, (_, idx) => {
                    const questionNumber = idx + 1;
                    const isCurrent = questionNumber === currentQuestion.number;
                    const isPast = questionNumber < currentQuestion.number;

                    return (
                      <button
                        type="button"
                        key={questionNumber}
                        className={
                          isCurrent ? "current" : isPast ? "active" : ""
                        }
                      >
                        {questionNumber}
                      </button>
                    );
                  })}
                </div>

                <div className="quiz-meta">
                  <p>Time Remaining</p>
                  <span>12:45</span>
                </div>

                <button type="button" className="submit-btn" disabled>
                  Submit Quiz
                </button>
                <p className="submit-note">COMPLETE ALL QUESTIONS TO SUBMIT</p>
              </div>
            </aside>
          </section>

          <div className="quiz-footer-actions">
            <button
              type="button"
              className="ghost-btn"
              onClick={handlePreviousQuestion}
            >
              ← Previous
            </button>
            <button
              type="button"
              className="next-btn"
              onClick={handleNextQuestion}
            >
              {isLastQuestion ? "Finish" : "Next Question →"}
            </button>
          </div>
        </section>
      </section>
    </main>
  );
}

export default QuizPage;
