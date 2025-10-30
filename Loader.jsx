import React from "react";

const Loader = () => {
  return (
    <div
      style={{
        border: "3px solid #ccc",
        borderTop: "3px solid #4d79ff",
        borderRadius: "50%",
        width: "20px",
        height: "20px",
        animation: "spin 1s linear infinite",
      }}
    />
  );
};

export default Loader;
