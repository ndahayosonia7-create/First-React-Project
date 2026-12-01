import React from "react";

const Button = ({ text = "confirm", color = "white", bg = "blue" }) => {
  return (
    <button
      className="button"
      style={{
        backgroundColor: bg,
        color: color,
      }}
    >
      {text}
    </button>
  );
};

export default Button;
