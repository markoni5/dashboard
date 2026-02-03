import React from "react";

function Button({ color, text, bgColor, marginLeft, marginTop }) {
  return (
    <button
      type="button"
      className="p-2 rounded-lg mt-4"
      style={{
        background: bgColor,
        color: color,
        marginLeft: marginLeft,
        maginTop: marginTop,
      }}
    >
      {text}
    </button>
  );
}

export default Button;
