import React, { useState } from "react";
import "./Header.css";

function Header() {
  

    const [visibleSection, setVisibleSection] = useState(null);

    const showLogin = () => setVisibleSection("login");
    const showRegister = () => setVisibleSection("register");

  return (
    <header className="custom-header">
      <div className="top-bar">
        <div className="slogan">
          Your fridge decides, we suggest. <span className="highlight">Subscribe</span>
        </div>
        <div className="auth-links">
        <button className="auth-button" onClick={showLogin}>Login</button>
        <button className="auth-button" onClick={showRegister}>Register</button>
        </div>
      </div>

      <div className="logo">Local Recipe</div>

      <div className="section-line" />

      <nav className="nav-buttons">
        <button>MY refrigerator</button>
        <button>Board</button>
        <button>Recipe List</button>
        <input type="text" placeholder="Search..." />
      </nav>

      <div className="section-line" />
    </header>
  );
}

export default Header;

