import { Link } from "react-router-dom";
import heroImage from "../assets/landing-hero.png";
import "./LandingPage.css";

function LandingPage() {
  const features = [
    {
      title: "Self-Paced Learning",
      text: "Learn on your own schedule with lifetime access to all course materials and updates."
    },
    {
      title: "Interactive Quizzes",
      text: "Reinforce your knowledge with hands-on exercises and real-time feedback loops."
    },
    {
      title: "Progress Dashboard",
      text: "Track your journey with intuitive data visualizations and milestone trackers."
    },
    {
      title: "Verified Certificates",
      text: "Earn industry-recognized credentials to boost your LinkedIn profile and resume."
    }
  ];
  const steps = [
    {
      number: "01",
      title: "Create Account",
      text: "Sign up in seconds and join a global community of learners."
    },
    {
      number: "02",
      title: "Enroll",
      text: "Choose from over 200+ specialized career paths."
    },
    {
      number: "03",
      title: "Learn",
      text: "Access video content, quizzes, and live mentoring sessions."
    },
    {
      number: "04",
      title: "Certificate",
      text: "Finish the full assessment and claim your verified certificate."
    }
  ];

  const courses = [
    {
      title: "Leadership & Strategy",
      meta: "12 Weeks    4.8k Enrolled",
      tone: "course-tone-1"
    },
    {
      title: "Digital Marketing Foundations",
      meta: "8 Weeks    5.1k Enrolled",
      tone: "course-tone-2"
    },
    {
      title: "UI/UX Design Masterclass",
      meta: "10 Weeks    4.2k Enrolled",
      tone: "course-tone-3"
    }
  ];

  const stories = [
    {
      quote:
        '"She-Portal completely changed my career trajectory. The UI/UX course was practical and the mentorship helped me land my dream role."',
      name: "Sarah Kamba",
      role: "Product Designer at TechCom"
    },
    {
      quote:
        '"The leadership training is top-notch. I felt supported every step of the way, and the certification was highly valued by my employer."',
      name: "Grace Richardson",
      role: "Project Manager"
    },
    {
      quote:
        '"I loved the self-paced format. Being able to balance my mentoring studies with full-time work was only possible through this portal."',
      name: "Michelle Chen",
      role: "Marketing Specialist"
    }
  ];

  return (
    <main className="landing-page">
      <header className="landing-topbar">
        <Link to="/" className="brand">
          She-Portal
        </Link>

        <nav className="landing-nav">
          <a href="#courses" className="active">
            Courses
          </a>
          <a href="#registration-process">Registration Process</a>
          <a href="#resources">Resources</a>
          <a href="#success-stories">Success Stories</a>
        </nav>

        <div className="landing-actions">
          <Link to="/login" className="signin-link">
            Sign In
          </Link>
          <Link to="/register" className="join-btn">
            Join Now
          </Link>
        </div>
      </header>

      <section className="hero">
        <article className="hero-copy">
          <p className="hero-badge">EMPOWERING FUTURE LEADERS</p>
          <h1>
            Empower Your
            <br />
            Future with <span>She-Portal</span>
          </h1>
          <p>
            Gain practical, market-ready skills through specialized learning
            paths designed for ambitious women. Accelerate your career growth
            with mentorship and community support.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="primary">
              Start Learning
            </Link>
            <a href="#courses" className="secondary">
              Explore Courses
            </a>
          </div>
        </article>

        <div className="hero-image-wrap">
          <img src={heroImage} alt="Student learning online" />
        </div>
      </section>

      <section className="stats">
        <article className="stat-card purple">
          <strong>50k+</strong>
          <span>Learners Enrolled</span>
        </article>
        <article className="stat-card peach">
          <strong>200+</strong>
          <span>Professional Courses</span>
        </article>
        <article className="stat-card lilac">
          <strong>15k+</strong>
          <span>Certificates Earned</span>
        </article>
      </section>

      <section className="success" id="courses">
        <h2>Designed for Your Success</h2>
        <p>
          Everything you need to advance your professional journey in one
          unified, supportive platform.
        </p>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="icon">◉</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-strip" id="registration-process">
        <h2>Your Journey to Success</h2>
        <p>Four simple steps to transform your professional capabilities.</p>
        <div className="journey-steps">
          {steps.map((step) => (
            <article key={step.number} className="journey-step">
              <span className="step-no">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="trending" id="resources">
        <div className="section-head">
          <div>
            <h2>Trending Courses</h2>
            <p>Start with our most popular learning paths today.</p>
          </div>
          <button type="button">View All Courses</button>
        </div>

        <div className="course-cards">
          {courses.map((course) => (
            <article key={course.title} className="trend-card">
              <div className={`trend-image ${course.tone}`}>
                <span className="new-pill">NEW</span>
              </div>
              <div className="trend-body">
                <h3>{course.title}</h3>
                <p>{course.meta}</p>
                <button type="button">View Details</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stories" id="success-stories">
        <h2>Learner Success Stories</h2>
        <p>Join thousands of women who have transformed their careers with She-Portal.</p>
        <div className="story-grid">
          {stories.map((story) => (
            <article key={story.name} className="story-card">
              <p className="quote">{story.quote}</p>
              <div className="story-author">
                <span className="avatar-dot" />
                <div>
                  <strong>{story.name}</strong>
                  <span>{story.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="join-cta">
        <h2>Join She-Portal Today</h2>
        <p>
          Sign up to get free and exclusive first-time access to courses and resources
          curated to thrive in the modern workplace.
        </p>
        <div className="join-actions">
          <Link to="/register" className="primary">
            Get Started Free
          </Link>
          <button type="button" className="secondary">
            Contact Sales
          </button>
        </div>
        <span>No credit card required for signup. Cancel free anytime.</span>
      </section>

      <footer className="landing-footer">
        <div className="footer-columns">
          <article>
            <h3>She-Portal</h3>
            <p>
              Empowering women worldwide through accessible, high-quality
              professional education and community mentorship.
            </p>
          </article>

          <article>
            <h4>PLATFORM</h4>
            <a href="#courses">All Courses</a>
            <a href="#mentorship">Mentorship</a>
            <a href="#scholarships">Scholarships</a>
            <a href="#business">Business Solutions</a>
          </article>

          <article>
            <h4>SUPPORT</h4>
            <a href="#help">Help Center</a>
            <a href="#guidelines">Community Guidelines</a>
            <a href="#contact">Contact Support</a>
            <a href="#faq">FAQ</a>
          </article>

          <article>
            <h4>LEGAL</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookie">Cookie Policy</a>
          </article>
        </div>

        <div className="footer-bottom">
          <p>© 2024 She-Portal. Empowering your professional journey.</p>
          <div className="social-icons">
            <span>🐦</span>
            <span>in</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default LandingPage;
