import React, { useEffect, useState } from "react";

const Theme = () => {
  // Reba niba hari amahitamo yabitswe mbere, bitabaye ibyo itangire iri kuri true
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme !== null ? JSON.parse(savedTheme) : true;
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
      <div className="flex-between">
        <div>
          <h3>Theme</h3>
          <span>
            <i>Customize your interface.</i>
          </span>
        </div>
      </div>
      <ol>
        <li className="flex-between">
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
        </li>
      </ol>
    </div>
  );
};

export default Theme;
