import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import "./DashboardPage.css";
import "./LessonPage.css";

function LessonPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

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

      <section className="dashboard-main lesson-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="lesson-layout">
          <section className="lesson-left">
            <div className="video-panel">
              <iframe
                className="video-embed"
                src="https://www.youtube.com/embed/aqz-KE-bpKQ"
                title="Lesson video placeholder"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="lesson-info">
              <p className="module-label">MODULE 3: STRATEGIC THINKING</p>
              <div className="title-row">
                <h1>3.2 Building a High-Impact Decision Framework</h1>
                <button type="button" className="mark-complete">
                  ✓ Mark as complete
                </button>
              </div>
              <p className="lesson-description">
                Learn how to synthesize complex data points into actionable
                leadership decisions while maintaining organizational agility.
              </p>
            </div>
          </section>

          <aside className="lesson-right">
            <div className="course-content-head">
              <h2>Course Content</h2>
              <div className="sidebar-progress">
                <div className="track">
                  <span />
                </div>
                <p>32%</p>
              </div>
            </div>

            <div className="lesson-sections">
              <div className="group-row">
                <p>1. Introduction</p>
                <span>3 Lessons</span>
              </div>
              <div className="group-row">
                <p>2. Core Leadership Values</p>
                <span>4 Lessons</span>
              </div>
              <div className="group-row active">
                <p>3. Strategic Thinking</p>
                <span />
              </div>

              <div className="sub-lessons">
                <div className="sub-lesson">
                  <p>3.1 Defining Strategy</p>
                  <span>12:05</span>
                </div>
                <div className="sub-lesson now-playing">
                  <p>3.2 Decision Frameworks</p>
                  <span>Now Playing</span>
                </div>
                <div className="sub-lesson locked">
                  <p>3.3 Case Study Analysis</p>
                  <span>24:18</span>
                </div>
              </div>

              <div className="group-row locked-row">
                <p>4. Global Communication</p>
                <span />
              </div>
            </div>

            <div className="knowledge-check-wrap">
              <button
                type="button"
                className="knowledge-check-btn"
                onClick={() => navigate("/quiz")}
              >
                Knowledge Check
              </button>
            </div>
          </aside>
        </section>
      </section>
    </main>
  );
}

export default LessonPage;
