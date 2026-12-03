import React from "react";

const Button = ({
  children,
  color = "white",
  bg = "blue",
  onClick,
  className,
  disabled,
  type,
}) => {
  return (
    <button
      className={`${className} button`}
      style={{
        backgroundColor: bg,
        color: color,
      }}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
