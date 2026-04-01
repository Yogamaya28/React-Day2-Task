import React, { useState } from 'react';

/* Choice 1: Literal Mirror Image (Horizontal Flip)
const TextMirror = () => {
  const [text, setText] = useState('');

  return (
    <div className="component-card">
      <h3>Text Mirror Component</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        className="text-input"
      />
      <p className="mirrored-text">Mirrored: <strong className="mirror-flip">{text}</strong></p>
    </div>
  );
};
*/

// --- Choice 2: Simple Mirror Code Option (Active) ---
const TextMirror = () => {
  const [text, setText] = useState('');

  return (
    <div className="component-card">
      <h3>Simple Text Mirror</h3>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type here..."
        className="text-input"
      />
      <p className="mirrored-text">Mirrored: <strong>{text}</strong></p>
    </div>
  );
};

export default TextMirror;
