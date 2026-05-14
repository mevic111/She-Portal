import { Link } from "react-router-dom";

function Sidebar({ activeItem = "dashboard", isOpen = false, onClose }) {
  const handleClick = () => {
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar ${isOpen ? "is-open" : ""}`}>
      <div className="brand-wrap">
        <div className="brand-logo">✦</div>
        <div>
          <h1>She-Portal</h1>
          <p>Grow with confidence</p>
        </div>
      </div>

      <nav className="side-nav">
        <Link
          to="/dashboard"
          className={activeItem === "dashboard" ? "active" : ""}
          onClick={handleClick}
        >
          Dashboard
        </Link>
        <a
          href="#courses"
          className={activeItem === "courses" ? "active" : ""}
          onClick={handleClick}
        >
          Courses
        </a>
        <Link
          to="/settings"
          className={activeItem === "settings" ? "active" : ""}
          onClick={handleClick}
        >
          Settings
        </Link>
      </nav>

      <Link to="/login" className="sidebar-login-btn" onClick={handleClick}>
        Logout
      </Link>
    </aside>
  );
}

export default Sidebar;
