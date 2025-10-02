import React from 'react';
import './EmotionDetector.css';

export default function EmotionDetector({ emotion, onChange }) {
  const emotions = ['Neutral', 'Curioso', 'Frustrado', 'Cansado', 'Inspirado'];

  return (
    <div className="emotion-detector">
      <h3>¿Cómo te sientes hoy?</h3>
      <div className="emotion-options">
        {emotions.map((e) => (
          <button
            key={e}
            className={emotion === e ? 'active' : ''}
            onClick={() => onChange(e)}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}