import React from 'react';
import './LevelSelector.css';

export default function LevelSelector({ selectedLevel, onSelect }) {
  const levels = ['Inicio', 'Intermedio', 'Experto'];

  return (
    <div className="level-selector">
      <h3>Selecciona tu nivel</h3>
      <div className="level-options">
        {levels.map((level) => (
          <button
            key={level}
            className={selectedLevel === level ? 'active' : ''}
            onClick={() => onSelect(level)}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
}