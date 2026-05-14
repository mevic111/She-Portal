import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import instructorImage from "../assets/instructor-profile.png";
import "./DashboardPage.css";
import "./CourseDetailPage.css";

function CourseDetailPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const scrollToSection = (sectionId) => (event) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const learnItems = [
    "Master the art of assertive yet empathetic communication.",
    'Develop a "Commanding Presence" in physical and digital spaces.',
    "Navigate political landscapes and influence decision-makers.",
    "Build a robust personal brand that precedes you in the boardroom."
  ];

  return (
    <main className="course-detail-page">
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

      <section className="course-detail-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="course-hero">
          <p className="course-meta">
            <span className="chip">LEADERSHIP</span> • ★ 4.9 (2.4k Reviews)
          </p>
          <h1>Mastering Executive Presence: A Guide for Female Leaders</h1>
          <p className="course-subtitle">
            Cultivate the confidence, communication skills, and strategic mindset
            required to command the room and accelerate your professional
            trajectory.
          </p>

          <div className="course-author-row">
            <div className="author-avatar">ER</div>
            <div>
              <strong>Dr. Elena Rodriguez</strong>
              <p>Executive Coach & TEDx Speaker</p>
            </div>
            <span>12 Hours</span>
            <span>English</span>
          </div>
        </section>

        <section className="course-content-grid">
          <article className="course-left">
            <div className="tabs">
              <a href="#overview" className="active" onClick={scrollToSection("overview")}>
                Overview
              </a>
              <a href="#curriculum" onClick={scrollToSection("curriculum")}>
                Curriculum
              </a>
              <a href="#instructor" onClick={scrollToSection("instructor")}>
                Instructor
              </a>
            </div>

            <h2 id="overview">About this course</h2>
            <p>
              In this comprehensive program, we dive deep into the nuances of
              executive presence. Beyond just "looking the part," executive
              presence is about how you communicate your value, how you handle
              high-stakes situations, and how you inspire trust in those around
              you.
            </p>
            <p>
              Designed specifically for women in mid-to-senior level roles, this
              course addresses the unique systemic challenges and psychological
              hurdles that often stand in the way of influential leadership.
            </p>

            <h3 className="what-learn-title">What you'll learn</h3>
            <div className="learn-grid">
              {learnItems.map((item) => (
                <div className="learn-item" key={item}>
                  <span className="learn-icon">✓</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="curriculum-head" id="curriculum">
              <h3 className="curriculum-title">Course Curriculum</h3>
              <p>8 Modules • 42 Lessons • 12h 45m total</p>
            </div>

            <div className="module-list">
              <div className="module-item">
                <span className="module-no">01</span>
                <div>
                  <strong>Foundations of Presence</strong>
                  <p>4 Lessons • 45m</p>
                </div>
                <span>﹀</span>
              </div>
              <div className="module-item">
                <span className="module-no">02</span>
                <div>
                  <strong>The Psychology of Authority</strong>
                  <p>6 Lessons • 1h 20m</p>
                </div>
                <span>︿</span>
              </div>
            </div>

            <section className="instructor-section" id="instructor">
              <div className="instructor-image-wrap">
                <img src={instructorImage} alt="Dr. Elena Rodriguez" />
              </div>

              <div className="instructor-content">
                <span className="mentor-badge">FEATURED MENTOR</span>
                <h3 className="instructor-name">Dr. Elena Rodriguez</h3>
                <p className="instructor-role">
                  Expert in Corporate Leadership &amp; Behavioral Psychology
                </p>
                <p className="instructor-bio">
                  Dr. Elena has spent over 15 years coaching CEOs and founders
                  at Fortune 500 companies. Her methodology blends evidence-based
                  psychological frameworks with practical corporate strategy to
                  help women break through the glass ceiling.
                </p>

                <div className="instructor-stats">
                  <div>
                    <strong>45k+</strong>
                    <span>STUDENTS</span>
                  </div>
                  <div>
                    <strong>12</strong>
                    <span>COURSES</span>
                  </div>
                  <div>
                    <strong>4.9</strong>
                    <span>RATING</span>
                  </div>
                </div>
              </div>
            </section>
          </article>

          <aside className="course-right">
            <div className="preview">▶</div>
            <div className="pricing">
              <p className="price">
                $199.00 <span>$299.00</span>
              </p>
              <span className="offer">33% OFF</span>
            </div>

            <button
              type="button"
              className="enroll"
              onClick={() => navigate("/lesson")}
            >
              Start Lesson
            </button>
            <button type="button" className="wishlist">
              Add to Wishlist
            </button>

            <h4>THIS COURSE INCLUDES:</h4>
            <ul>
              <li>12 hours on-demand video</li>
              <li>24 downloadable resources</li>
              <li>Full lifetime access</li>
              <li>Access on mobile and TV</li>
              <li>Certificate of completion</li>
            </ul>

            <div className="actions">
              <button type="button">SHARE</button>
              <button type="button">GIFT</button>
            </div>
          </aside>
        </section>
      </section>
    </main>
  );
}

export default CourseDetailPage;
