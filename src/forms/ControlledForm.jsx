import React, { useState } from "react";
import Button from "../components/Button";

const ControlledForm = () => {
  const [value, setValue] = useState("");

  return (
    <div>
      <h3>Controlled Form</h3>
      <form>
        <input
          type="text"
          placeholder="Type anything..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button>clear</Button>
      </form>
      <p>{value}</p>
    </div>
  );
};

export default ControlledForm;
