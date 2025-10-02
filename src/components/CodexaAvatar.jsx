import React from 'react';
import './CodexaAvatar.css';

export default function CodexaAvatar({ emotion }) {
  const emotionMap = {
    Curioso: '🤔',
    Frustrado: '😠',
    Inspirado: '✨',
    Sereno: '😌',
    Determinado: '🔥'
  };

  const symbol = emotionMap[emotion] || '🧠';

  return (
    <div className={`codexa-avatar ${emotion.toLowerCase()}`}>
      <div className="avatar-symbol">{symbol}</div>
      <p>Codexa percibe que estás: <strong>{emotion}</strong></p>
    </div>
  );
}