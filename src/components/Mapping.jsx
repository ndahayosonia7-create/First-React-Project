import React from "react";

const Mapping = ({ list }) => {
  return (
    <div className="displaying-list">
      {list.map((item, idx) => (
        <span key={idx} className="highlight gaped-list">
          {item}
        </span>
      ))}
    </div>
  );
};

export default Mapping;
