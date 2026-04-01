import React from 'react';

const TrafficLight = ({ color }) => {
  let message = '';
  switch (color) {
    case 'red':
      message = 'Stop';
      break;
    case 'yellow':
      message = 'Slow Down';
      break;
    case 'green':
      message = 'Go';
      break;
    default:
      message = 'Unknown Color';
  }

  return (
    <div className={`traffic-light-container light-${color}`}>
      <div className={`light red-light ${color === 'red' ? 'active' : ''}`}></div>
      <div className={`light yellow-light ${color === 'yellow' ? 'active' : ''}`}></div>
      <div className={`light green-light ${color === 'green' ? 'active' : ''}`}></div>
      <p className="traffic-message">{message}</p>
    </div>
  );
};

export default TrafficLight;
