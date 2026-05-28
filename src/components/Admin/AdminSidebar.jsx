import { Link } from "react-router-dom";
import "./AdminShared.css";

function AdminSidebar({ active = "dashboard" }) {
  return (
    <aside className="admin-shared-sidebar">
      <div className="admin-shared-brand">
        <h1>She-Portal</h1>
        <p>Admin Dashboard</p>
      </div>

      <nav className="admin-shared-nav">
        <Link
          to="/admin/dashboard"
          className={active === "dashboard" ? "active" : ""}
        >
          Dashboard
        </Link>
        <Link to="/admin/students" className={active === "students" ? "active" : ""}>
          Students
        </Link>
        <button type="button">Courses</button>
        <button type="button">Settings</button>
      </nav>

      <Link to="/login" className="admin-shared-logout-btn">
        Logout
      </Link>
    </aside>
  );
}

export default AdminSidebar;
