import React, { useState } from "react";
import Button from "../components/Button";

const Theme = () => {
  const [darkMode, setDarkMode] = useState(true); // [variable, function]

  function togglestate() {
    setDarkMode(!darkMode); /// false => true, true => false by use of ! (not)
  }

  // using arrow function
  //
  //   const togglestate = () => {
  //     setDarkMode(!darkMode);
  //   }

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
        <li>
          <span>Dark mode</span>
          <div className="flex-items-center">
            {darkMode ? "ON" : "OFF"}&nbsp;
            <button className="toggle" onClick={togglestate}>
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
