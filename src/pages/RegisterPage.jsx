import { Link } from "react-router-dom";
import "./RegisterPage.css";
import illustration from "../assets/register-illustration.png";

function RegisterPage() {
  return (
    <main className="register-page">
      <section className="register-layout">
        <aside className="register-left">
          <div className="left-badge">EMPOWERING WOMEN WORLDWIDE</div>
          <h1>Elevate your professional journey with She-Portal.</h1>
          <p>
            Join a global community of ambitious women learning, collaborating,
            and growing together in a supportive environment.
          </p>

          <div className="left-visual-wrap">
            <img src={illustration} alt="Professional mentor visual" />
          </div>
        </aside>

        <section className="register-right">
          <p className="register-title">Create Account</p>
          <p className="register-subtitle">
            Start your learning journey today. No credit card required.
          </p>

          <div className="social-signup">
            <button type="button">Google</button>
            <button type="button">Facebook</button>
          </div>

          <div className="register-divider">
            <span />
            <p>OR WITH EMAIL</p>
            <span />
          </div>

          <form className="register-form">
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" type="text" placeholder="Eleanor Vance" />

            <label htmlFor="regEmail">Email Address</label>
            <input
              id="regEmail"
              type="email"
              placeholder="eleanor@example.com"
            />

            <label htmlFor="regPassword">Password</label>
            <input id="regPassword" type="password" placeholder="••••••••" />
            <div className="strength-row">
              <span>Password strength</span>
              <span className="strong">Strong</span>
            </div>
            <div className="strength-bar" />

            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
            />

            <label className="terms">
              <input type="checkbox" />
              <span>
                I agree to the <a href="#terms">Terms of Service</a> and{" "}
                <a href="#privacy">Privacy Policy</a>.
              </span>
            </label>

            <Link to="/dashboard" className="create-account-btn">
              Create Account
            </Link>
          </form>

          <p className="signin-text">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </section>
      </section>
    </main>
  );
}

export default RegisterPage;
