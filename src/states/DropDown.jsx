import React from "react";

const DropDown = () => {
  return (
    <div className="down">
      <h2>Choose your prefered navigation method</h2>
      <select name="methods" id="dropdown">
        <option value="">By Foot</option>
        <option value="">By MotorCycle</option>
        <option value="">By Car</option>
        <option value="">By Plane</option>
      </select>
    </div>
  );
};

export default DropDown;
