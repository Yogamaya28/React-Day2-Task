import React, { useState } from 'react';

const EventAndTransitionHandling = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="component-card">
      <h3>Color Box</h3>
      <div 
        className={`color-box ${isHovered ? 'hovered' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isHovered ? 'Hovered!' : 'Hover Me'}
      </div>
    </div>
  );
};

export default EventAndTransitionHandling;
