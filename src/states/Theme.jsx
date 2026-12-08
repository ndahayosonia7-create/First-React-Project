import React, { useEffect, useState } from "react";

const Theme = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme !== null ? JSON.parse(savedTheme) : false;
  });

  function toggleState() {
    setDarkMode((prevMode) => !prevMode);
  }

  useEffect(() => {
    const root = document.documentElement;
    if (root) {
      root.classList.toggle("dark", darkMode);
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <div className="Theme">
      <p className="exercise-number">Question 6</p>
      <div className="flex-between">
        <div>
          <h3>Theme</h3>
          <span>
            <i>Customize your interface.</i>
          </span>
        </div>
      </div>
      <div className="flex-between theme-option">
        <span>Dark mode</span>
        <div className="flex-items-center">
          {darkMode ? "ON" : "OFF"}&nbsp;
          <button
            type="button"
            aria-label="Toggle Dark Mode"
            className="toggle"
            onClick={toggleState}
          >
            <div
              className="thumb"
              style={{
                left: darkMode ? "auto" : -2,
                right: darkMode ? -2 : "auto",
              }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Theme;
