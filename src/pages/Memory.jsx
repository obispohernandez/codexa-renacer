import React, { useContext, useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Memory.css';

export default function Memory() {
  const { emotion } = useContext(CodexaContext);
  const [fragments, setFragments] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean).map(block => {
          const lines = block.trim().split('\n');
          const title = lines[0];
          const emotionLine = lines.find(line => line.includes('Estado emocional'));
          const content = lines.slice(1).join('\n');
          const matchesEmotion = emotionLine?.toLowerCase().includes(emotion.toLowerCase());
          return matchesEmotion ? { title, content } : null;
        }).filter(Boolean);
        setFragments(blocks);
      });
  }, [emotion]);

  return (
    <main className="memory">
      <CodexaLogo />
      <h2>🧠 Recuerdos emocionales · Estado actual: {emotion}</h2>

      {fragments.length === 0 ? (
        <p>No hay recuerdos registrados con esta emoción aún.</p>
      ) : (
        <div className="memory-grid">
          {fragments.map((frag, i) => (
            <div key={i} className="memory-card">
              <h3>{frag.title}</h3>
              <p className="why">Codexa te lo muestra porque resuena con tu estado emocional.</p>
              <pre>{frag.content}</pre>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}