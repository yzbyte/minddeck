function Topbar({ theme, toggleTheme, currentUser, handleLogout }) {
  return (
    <header className="topbar">
      <div className="logo-wrap">
        <div className="logo-icon">🧠</div>
        <div>
          <h1>MindDeck</h1>
          <p>Stack your knowledge. Master your mind.</p>
        </div>
      </div>

      <div className="topbar-actions">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <div className="user-box">
          <img
            src={currentUser.profilePicture}
            alt="Profile"
            className="user-avatar"
          />
          <div>
            <strong>
              {currentUser.firstName} {currentUser.lastName}
            </strong>
            <p>{currentUser.email}</p>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;