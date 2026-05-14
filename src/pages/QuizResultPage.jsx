import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import "./DashboardPage.css";
import "./QuizResultPage.css";

function QuizResultPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

      <section className="dashboard-main quiz-result-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="quiz-result-layout">
        <article className="result-main-card">
          <p className="result-label">QUIZ COMPLETE</p>
          <h1>Exceptional work, Sarah!</h1>
          <p className="result-description">
            You&apos;ve successfully completed the Advanced Leadership
            <br />
            <strong className="result-description__line2">Frameworks module quiz.</strong>
          </p>

          <div className="result-actions">
            <button type="button" className="continue-btn">
              Continue Learning →
            </button>
            <button type="button" className="retake-btn">
              Retake Quiz
            </button>
          </div>

          <div className="score-ring">
            <strong>85%</strong>
            <span>Passing Score</span>
          </div>
        </article>

        <aside className="result-side-cards">
          <div className="metric-card">
            <p>Correct Answers</p>
            <strong>17/20</strong>
          </div>
          <div className="metric-card">
            <p>Incorrect Answers</p>
            <strong>03</strong>
          </div>
          <div className="metric-card">
            <p>Time Spent</p>
            <strong>12:45</strong>
            <span>min</span>
          </div>
        </aside>
        </section>
      </section>
    </main>
  );
}

export default QuizResultPage;
