function TopHeader({ onMenuToggle }) {
  return (
    <header className="topbar">
      <button type="button" className="menu-toggle" onClick={onMenuToggle}>
        ☰
      </button>
      <input type="text" placeholder="Search for courses, skills..." />
      <div className="topbar-right">
        <span>◌</span>
        <span>⚙</span>
        <a href="#help">Help</a>
        <div className="profile">
          <div>
            <strong>Sarah Jenkins</strong>
            <p>PREMIUM LEARNER</p>
          </div>
          <div className="avatar">👩</div>
        </div>
      </div>
    </header>
  );
}

export default TopHeader;
