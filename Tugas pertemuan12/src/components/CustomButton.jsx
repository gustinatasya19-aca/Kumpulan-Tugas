
import React from "react";

function CustomButton({
  children,
  className = "",
  style = {},
  ...rest
}) {
  return (
    <button
      className={`custom-button ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}

export default CustomButton;
