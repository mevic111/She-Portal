import "./AdminShared.css";

function AdminTopbar({
  searchPlaceholder,
  rightContent = "profile"
}) {
  return (
    <header className="admin-shared-topbar">
      <input type="text" placeholder={searchPlaceholder} />

      {rightContent === "icons" ? (
        <div className="admin-shared-icons">
          <span>🔔</span>
          <span>❔</span>
          <span className="admin-shared-avatar">👩</span>
        </div>
      ) : (
        <div className="admin-shared-user">
          <div>
            <strong>Admin User</strong>
            <p>SYSTEM MANAGER</p>
          </div>
          <span className="admin-shared-avatar">👩</span>
        </div>
      )}
    </header>
  );
}

export default AdminTopbar;
