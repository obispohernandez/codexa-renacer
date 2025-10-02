import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Evolution.css';

export default function Evolution() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean).map(block => {
          const lines = block.trim().split('\n');
          const title = lines[0];
          const emotionLine = lines.find(line => line.includes('Estado emocional'));
          const actions = lines.filter(line => line.startsWith('-')).map(line => line.replace('- ', ''));
          const emotion = emotionLine?.split(':')[1]?.trim();
          return { title, emotion, actions };
        });
        setSessions(blocks);
      });
  }, []);

  return (
    <main className="evolution">
      <CodexaLogo />
      <h2>📈 Evolución narrativa y técnica</h2>

      <div className="session-columns">
        {sessions.map((session, i) => (
          <div key={i} className="session-block">
            <h3>{session.title}</h3>
            <p>💠 Emoción: <strong>{session.emotion}</strong></p>
            <ul>
              {session.actions.map((action, j) => (
                <li key={j}>🔧 {action}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}