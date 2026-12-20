function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Student feedback home">
        <span className="brand-mark" aria-hidden="true">
          S
        </span>
        <span className="brand-name">Student / Feedback</span>
      </a>
      <div className="topbar-note">
        <span className="online-dot" aria-hidden="true" />
        Course experience
      </div>
    </header>
  );
}

export default Navbar;
