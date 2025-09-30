import React from 'react';

// Props: handleLoginClick, handleThemeSwitch, theme
const Header = ({ handleLoginClick, handleThemeSwitch, theme }) => {
  return (
    <header className="header">
      <h2>Student AI Notes</h2>
      <div className="header-controls">
        <button onClick={handleThemeSwitch} className="btn">
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
        <button onClick={handleLoginClick} className="btn btn-primary">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;