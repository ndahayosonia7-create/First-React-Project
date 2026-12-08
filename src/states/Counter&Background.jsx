import React, { useState, useEffect } from "react";

const Counter = () => {
  const [result, setResult] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDark, setIsDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setIsDark(e.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  function subtract() {
    setResult(result - 1);
  }

  // Pick colors based on dark mode and hover state
  const backgroundColor = isDark
    ? isHovered
      ? "#1e3a5f" // Dark slate blue on hover
      : "#18181b" // Dark background by default
    : isHovered
      ? "lightblue"
      : "white";

  return (
    <section className="counter">
      <p className="exercise-number">Question 7 & 8</p>
      <h2>Counter.</h2>
      <div
        className="container"
        onPointerOver={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
        style={{
          backgroundColor,
          color: isDark ? "#f4f4f5" : "#18181b", // Ensures text stays readable
          transition: "background-color 0.2s ease",
        }}
      >
        <button onClick={subtract}>
          <i className="fa-solid fa-minus"></i>
        </button>
        <div className="result">{result}</div>
        <button onClick={() => setResult(result + 1)}>
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>
    </section>
  );
};

export default Counter;
