import React, { useState } from "react";

const DropDown = () => {
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const [choosen, setChoosen] = useState("Select a method");

  const choose = (choice) => {
    setChoosen(choice);
    setIsChoiceOpen(false);
  };
  return (
    <section className="down">
      <p className="exercise-number">Question 10</p>
      <h2>Choose your prefered navigation method</h2>
      <div id="dropdown-container">
        <div
          className="dropdown-choice"
          onClick={() => setIsChoiceOpen((prev) => !prev)}
        >
          <span>{choosen}</span>
          {isChoiceOpen ? (
            <i className="fa-solid fa-chevron-down"></i>
          ) : (
            <i className="fa-solid fa-chevron-up"></i>
          )}
        </div>
        {isChoiceOpen && (
          <ul name="methods" id="dropdown">
            <li onClick={() => choose("By Foot")}>By Foot</li>
            <li onClick={() => choose("By MotorCycle")}>By MotorCycle</li>
            <li onClick={() => choose("By Car")}>By Car</li>
            <li onClick={() => choose("By Plane")}>By Plane</li>
          </ul>
        )}
      </div>
    </section>
  );
};

export default DropDown;
