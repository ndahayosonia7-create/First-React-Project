import React, { useState } from "react";
import Button from "../components/Button";

const ControlledForm = () => {
  const [value, setValue] = useState("");

  return (
    <div>
      <p className="exercise-number">Question 12</p>
      <h2>Controlled Form</h2>
      <form>
        <input
          type="text"
          placeholder="Type anything..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button type="button" onClick={() => setValue("")}>
          clear
        </Button>
      </form>
      <p>{value}</p>
    </div>
  );
};

export default ControlledForm;
