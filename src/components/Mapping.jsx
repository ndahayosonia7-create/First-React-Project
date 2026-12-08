import React from "react";
import Button from "./Button";

const Mapping = ({ list }) => {
  return (
    <div className="displaying-list">
      <p className="exercise-number">Question 5</p>
      <div className="flex-items-center">
        {list.map((item, idx) => (
          <Button key={idx} color="blue" bg={idx === 0 ? "#CCA700" : "white"}>
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Mapping;
