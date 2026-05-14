import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardPage.css";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";

function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const courses = [
    {
      title: "Empathetic Leadership in...",
      description:
        "Master the art of leading diverse teams with high emotional intelligence and...",
      progress: 65,
      tag: "LEADERSHIP",
      imageClass: "course-image leadership",
      ctaText: "Start Course",
      ctaRoute: "/courses/detail"
    },
    {
      title: "Strategic Planning...",
      description:
        "Learn to build robust business strategies that scale and drive long-...",
      progress: 20,
      tag: "BUSINESS",
      imageClass: "course-image business",
      ctaText: "Resume Lesson",
      ctaRoute: "/lesson"
    },
    {
      title: "Advanced Digital Marketing",
      description:
        "Deep dive into data-driven marketing tactics and consumer behavior...",
      progress: 88,
      tag: "MARKETING",
      imageClass: "course-image marketing",
      ctaText: "Resume Lesson",
      ctaRoute: "/lesson"
    }
  ];

  return (
    <main className="dashboard-page">
      <Sidebar
        activeItem="dashboard"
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

      <section className="dashboard-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="welcome">
          <h2>Welcome back, Sarah</h2>
          <p>You&apos;ve completed 2 lessons this week. Keep the momentum going!</p>
        </section>

        <section className="stats-grid">
          <article className="progress-card">
            <p className="mini-title">OVERALL PROGRESS</p>
            <h3>Courses in Progress</h3>
            <div className="progress-footer">
              <div className="avatars">
                <span />
                <span />
                <span>+2</span>
              </div>
              <div className="course-count">
                <strong>04</strong>
                <p>Active Courses</p>
              </div>
            </div>
          </article>

          <article className="small-stat completed">
            <p className="icon">◔</p>
            <p className="label">COMPLETED</p>
            <strong>12</strong>
            <span>Courses finished</span>
          </article>

          <article className="small-stat certificates">
            <p className="icon">◉</p>
            <p className="label">CERTIFICATES</p>
            <strong>08</strong>
            <span>Verified credentials</span>
          </article>
        </section>

        <section className="continue-learning">
          <div className="learning-head">
            <h3>Continue Learning</h3>
            <a href="#learning">View All Learning →</a>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.title}>
                <div className={course.imageClass}>
                  <span className="course-tag">{course.tag}</span>
                </div>
                <div className="course-body">
                  <h4>{course.title}</h4>
                  <p>{course.description}</p>
                  <div className="course-progress-row">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div
                    className="bar"
                    style={{
                      background: `linear-gradient(90deg, #d6b899 0 ${course.progress}%, #e8e0da ${course.progress}% 100%)`
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => navigate(course.ctaRoute)}
                  >
                    {course.ctaText}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default DashboardPage;
