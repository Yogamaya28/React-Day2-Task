import React, { useState } from 'react';
import './App.css';
import Button from './components/Button';
import Toggle from './components/Toggle';
import TextMirror from './components/TextMirror';
import EventAndTransitionHandling from './components/EventAndTransitionHandling';
import TrafficLight from './components/TrafficLight';
import TodoList from './components/TodoList';

function App() {
  const [trafficColor, setTrafficColor] = useState('red');

  const cycleLight = () => {
    setTrafficColor(prevColor => {
      if (prevColor === 'red') return 'green';
      if (prevColor === 'green') return 'yellow';
      return 'red';
    });
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Exercise Dashboard</h1>
      </header>

      <main className="dashboard-grid">
        <section className="exercise-section">
          <h2>1. Props & Ref Props</h2>
          <div className="component-card button-showcase">
            <h3>Button Component</h3>
            <div className="button-group">
              <Button label="Primary" color="var(--color-primary)" />
              <Button label="Success" color="#10b981" />
              <Button label="Danger" color="var(--color-danger)" />
            </div>
          </div>
        </section>

        <section className="exercise-section">
          <h2>2. Managing State</h2>
          <Toggle />
          <TextMirror />
        </section>

        <section className="exercise-section">
          <h2>3. Event Handling</h2>
          <EventAndTransitionHandling />
        </section>

        <section className="exercise-section">
          <h2>4. Conditional Rendering</h2>
          <div className="component-card traffic-showcase">
            <h3>Traffic Light</h3>
            <TrafficLight color={trafficColor} />
            <button className="action-btn cycle-btn" onClick={cycleLight}>
              Cycle
            </button>
          </div>
        </section>

        <section className="exercise-section split-full">
          <h2>5. Lists & Keys</h2>
          <TodoList />
        </section>
      </main>
    </div>
  );
}

export default App;
