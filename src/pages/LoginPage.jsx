import "./LoginPage.css";
import illustration from "../assets/login-illustration.png";
import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card">
        <div
          className="login-card__art"
          style={{ backgroundImage: `url(${illustration})` }}
        >
          <div className="login-card__overlay" />
          <div className="login-card__art-content">
            <h1>Empower Your Learning Journey.</h1>
            <p>
              Join a community of ambitious women dedicated to professional
              growth and shared success.
            </p>
            <div className="members">
              <div className="avatars">
                <span className="avatar a1" />
                <span className="avatar a2" />
                <span className="avatar a3" />
              </div>
              <span className="members-text">Join 10,000+ members</span>
            </div>
          </div>
        </div>

        <div className="login-card__form-pane">
          <p className="brand">She-Portal</p>
          <h2>Welcome Back</h2>
          <p className="subtitle">Enter your details to access your dashboard.</p>

          <form className="form">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <div className="field">
              <span className="field-icon">@</span>
              <input id="email" type="email" placeholder="name@company.com" />
            </div>

            <div className="password-row">
              <label htmlFor="password">PASSWORD</label>
              <a href="#forgot">Forgot Password?</a>
            </div>
            <div className="field">
              <span className="field-icon">*</span>
              <input id="password" type="password" placeholder="••••••••" />
            </div>

            <label className="remember">
              <input type="checkbox" />
              <span>Remember me for 30 days</span>
            </label>

            <Link to="/dashboard" className="sign-in-btn">
              Sign In
            </Link>
          </form>

          <div className="separator">
            <span />
            <p>OR CONTINUE WITH</p>
            <span />
          </div>

          <div className="social-row">
            <button type="button" className="social-btn">
              Google
            </button>
            <button type="button" className="social-btn">
              Facebook
            </button>
          </div>

          <p className="register">
            Don&apos;t have an account? <Link to="/register">Create Account</Link>
          </p>

          <footer className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <span>&copy; 2024 She-Portal</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
