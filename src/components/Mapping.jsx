import React from "react";

const Mapping = ({ list }) => {
  return (
    <div className="displaying-list">
      <p className="exercise-number">Question 5</p>
      <div className="flex-items-center">
        {list.map((item, idx) => (
          <span key={idx} className="highlight gaped-list">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Mapping;
