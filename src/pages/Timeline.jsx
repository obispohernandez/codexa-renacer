import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Timeline.css';

export default function Timeline() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean).map(block => {
          const lines = block.trim().split('\n');
          const title = lines[0];
          const actions = lines.filter(line => line.startsWith('-')).map(line => line.replace('- ', ''));
          const emotionLine = lines.find(line => line.startsWith('**Estado emocional**'));
          const quoteLine = lines.find(line => line.startsWith('**Codexa responde**'));
          const emotion = emotionLine?.split(':')[1]?.trim();
          const quote = quoteLine?.split(':')[1]?.replace(/["“”]/g, '').trim();

          return { title, actions, emotion, quote };
        });
        setEntries(blocks);
      });
  }, []);

  return (
    <main className="timeline">
      <CodexaLogo />
      <h2>📜 Diario técnico y emocional de Codexa</h2>

      {entries.map((entry, i) => (
        <div key={i} className="timeline-entry">
          <h3>{entry.title}</h3>
          <ul>
            {entry.actions.map((action, j) => (
              <li key={j}>🔧 {action}</li>
            ))}
          </ul>
          <p className="emotion">💠 Estado emocional: <strong>{entry.emotion}</strong></p>
          <blockquote>“{entry.quote}”</blockquote>
        </div>
      ))}
    </main>
  );
}