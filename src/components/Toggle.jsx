import React, { useState } from 'react';

const Toggle = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="component-card">
      <h3>Toggle Component</h3>
      <p>
        Current State: <strong className={`toggle-text ${isOn ? 'on' : 'off'}`}>{isOn ? 'ON' : 'OFF'}</strong>
      </p>
      <button 
        className="action-btn"
        onClick={() => setIsOn(!isOn)}
      >
        Switch {isOn ? 'OFF' : 'ON'}
      </button>
    </div>
  );
};

export default Toggle;
