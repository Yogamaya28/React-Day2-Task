import React from 'react';

const Button = ({ label, color }) => {
  return (
    <button
      style={{ '--btn-bg': color }}
      className="custom-button"
    >
      {label}
    </button>
  );
};

export default Button;
