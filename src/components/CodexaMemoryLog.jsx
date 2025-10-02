import React from 'react';
import './CodexaMemoryLog.css';

export default function CodexaMemoryLog({ history }) {
  return (
    <div className="memory-log">
      <h3>Historial de conversación</h3>
      <ul>
        {history.map((entry, index) => (
          <li key={index}>
            <div className="user-entry">👤 Tú: {entry.input}</div>
            <div className="codexa-entry">🧠 Codexa: {entry.response}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}