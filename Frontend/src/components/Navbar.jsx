
import { useEffect, useState } from "react";

function Navbar() {
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("campulseUser") || "null");
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getUser);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("campulseTheme") === "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const currentPath = window.location.pathname;

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("campulseTheme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const syncUser = () => setUser(getUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("focus", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("focus", syncUser);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const handleLogout = () => {
    localStorage.removeItem("campulseUser");
    setUser(null);
    window.location.href = "/login";
  };

  const isActive = (path) => {
    if (path === "/") return currentPath === "/";
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Events", path: "/events" },
    ...(user?.role === "admin"
      ? [{ label: "Dashboard", path: "/admin" }]
      : []),
    ...(user?.role === "student"
      ? [{ label: "My Registrations", path: "/my-registrations" }]
      : []),
  ];

  return (
    <header className="campulse-nav-wrap">
      <nav className="campulse-navbar">
        <a className="campulse-brand" href="/" aria-label="CAMPULSE Home">
          <span className="campulse-brand-icon">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <path d="M5 20 L22 7 L39 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 19 V36 H34 V19" fill="#e9c46a" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M18 36 V25 Q22 20 26 25 V36" fill="#f7f6ef" stroke="currentColor" strokeWidth="2" />
              <path d="M5 39 H39" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="34" cy="9" r="4" fill="#d58f68" />
            </svg>
          </span>
          <span className="campulse-brand-text">
            CAMPULSE<span className="campulse-brand-period">.</span>
            <small>YOUR CAMPUS, IN MOTION</small>
          </span>
        </a>

        <button
          className={`campulse-menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`campulse-nav-content ${menuOpen ? "menu-open" : ""}`}>
          <div className="campulse-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={`campulse-nav-link ${isActive(link.path) ? "active" : ""}`}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.label}
                {isActive(link.path) && <span className="campulse-nav-dot" />}
              </a>
            ))}
          </div>

          <div className="campulse-nav-actions">
            <button
              className="campulse-theme-toggle"
              type="button"
              onClick={() => setDarkMode((previous) => !previous)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <span>{darkMode ? "☾" : "☀"}</span>
            </button>

            {!user ? (
              <a className="campulse-login-button" href="/login">
                Login <span>↗</span>
              </a>
            ) : (
              <div className="campulse-user-area">
                <div className="campulse-user-avatar">
                  {(user.name || "U").trim().charAt(0).toUpperCase()}
                </div>
                <span className="campulse-user-name">
                  {user.name || "Student"}
                </span>
                <button
                  className="campulse-logout-button"
                  type="button"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
