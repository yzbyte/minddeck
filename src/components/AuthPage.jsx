import { useState } from "react";

function AuthPage({
  theme,
  toggleTheme,
  authMode,
  switchAuthMode,
  authError,
  authMessage,
  loginForm,
  signupForm,
  loginErrors,
  signupErrors,
  signupPreview,
  signupFileName,
  handleLoginChange,
  handleSignupChange,
  handleSignupImage,
  handleLogin,
  handleSignup,
}) {
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="page auth-page">
      <button className="theme-toggle floating" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>

      <div className="auth-shell">
        <div className="welcome-panel">
          <div className="brand-badge">MindDeck</div>
          <h1>Welcome to MindDeck</h1>
          <p className="subtitle">Stack your knowledge. Master your mind.</p>

          <div className="welcome-card">
            <h3>Great for studying</h3>
            <ul>
              <li>Create decks by subject</li>
              <li>Flip cards for question and answer review</li>
              <li>Track your learning progress</li>
              <li>Use shuffle mode for better recall</li>
            </ul>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-switch">
            <button
              className={authMode === "login" ? "active" : ""}
              onClick={() => switchAuthMode("login")}
            >
              Login
            </button>
            <button
              className={authMode === "signup" ? "active" : ""}
              onClick={() => switchAuthMode("signup")}
            >
              Create Account
            </button>
          </div>

          {authMessage && <div className="success-box">{authMessage}</div>}
          {authError && <div className="error-box">{authError}</div>}

          {authMode === "login" ? (
            <form onSubmit={handleLogin} className="form">
              <h2>Login</h2>

              <div className="input-group">
                <label>
                  Email <span className="label-required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                />
                {loginErrors.email && (
                  <small className="field-error">{loginErrors.email}</small>
                )}
              </div>

              <div className="input-group">
                <label>
                  Password <span className="label-required">*</span>
                </label>

                <div className="password-field">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                  >
                    {showLoginPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {loginErrors.password && (
                  <small className="field-error">{loginErrors.password}</small>
                )}
              </div>

              <button type="submit" className="primary-btn">
                Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="form">
              <h2>Create Account</h2>

              <div className="grid-2">
                <div className="input-group">
                  <label>
                    First Name <span className="label-required">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={signupForm.firstName}
                    onChange={handleSignupChange}
                  />
                  {signupErrors.firstName && (
                    <small className="field-error">{signupErrors.firstName}</small>
                  )}
                </div>

                <div className="input-group">
                  <label>
                    Last Name <span className="label-required">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={signupForm.lastName}
                    onChange={handleSignupChange}
                  />
                  {signupErrors.lastName && (
                    <small className="field-error">{signupErrors.lastName}</small>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label>
                  Email <span className="label-required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={signupForm.email}
                  onChange={handleSignupChange}
                />
                {signupErrors.email && (
                  <small className="field-error">{signupErrors.email}</small>
                )}
              </div>

              <div className="grid-2">
                <div className="input-group">
                  <label>
                    Password <span className="label-required">*</span>
                  </label>

                  <div className="password-field">
                    <input
                      type={showSignupPassword ? "text" : "password"}
                      name="password"
                      placeholder="At least 8 chars with letters and numbers"
                      value={signupForm.password}
                      onChange={handleSignupChange}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowSignupPassword((prev) => !prev)}
                    >
                      {showSignupPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {signupErrors.password && (
                    <small className="field-error">{signupErrors.password}</small>
                  )}
                </div>

                <div className="input-group">
                  <label>
                    Confirm Password <span className="label-required">*</span>
                  </label>

                  <div className="password-field">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm password"
                      value={signupForm.confirmPassword}
                      onChange={handleSignupChange}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {signupErrors.confirmPassword && (
                    <small className="field-error">
                      {signupErrors.confirmPassword}
                    </small>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label>
                  Profile Picture <span className="label-required">*</span>
                </label>

                <label className="file-upload-box" htmlFor="profilePicture">
                  <span className="file-upload-button">Upload Image</span>
                  <span className="file-upload-name">
                    {signupFileName || "No file selected"}
                  </span>
                </label>

                <input
                  id="profilePicture"
                  className="file-hidden"
                  type="file"
                  accept="image/*"
                  onChange={handleSignupImage}
                />

                {signupErrors.profilePicture && (
                  <small className="field-error">
                    {signupErrors.profilePicture}
                  </small>
                )}
              </div>

              {signupPreview && (
                <div className="profile-preview-wrap">
                  <img
                    src={signupPreview}
                    alt="Profile preview"
                    className="profile-preview"
                  />
                </div>
              )}

              <button type="submit" className="primary-btn">
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;