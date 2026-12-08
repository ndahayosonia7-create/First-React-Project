import React, { useState } from "react";

const Counter = () => {
  const [result, setResult] = useState(0);
  const [Background, setBackground] = useState("#e7f5f281");

  function add() {
    setResult(result - 1);
  }

  return (
    <section className="counter">
      <p className="exercise-number">Question 7 & 8</p>
      <h2>Counter.</h2>
      <div
        className="container"
        onPointerOver={() => setBackground("lightblue")}
        onPointerOut={() => setBackground("white")}
        style={{ backgroundColor: Background }}
      >
        <button onClick={add}>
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
