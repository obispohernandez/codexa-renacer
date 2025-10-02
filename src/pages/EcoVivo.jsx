import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './EcoVivo.css';

export default function EcoVivo() {
  const [echoes, setEchoes] = useState([]);

  useEffect(() => {
    fetch('/codexa-intentions-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌱').filter(Boolean);
        const parsed = blocks.map(b => {
          const lines = b.trim().split('\n');
          const date = lines[0]?.trim();
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
          const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
          const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();
          return { date, emotion, phrase, action, level };
        }).filter(e => e.level === 'Semilla poética');

        setEchoes(parsed);
      });
  }, []);

  return (
    <main className="eco-vivo">
      <CodexaLogo />
      <h2>🔊 Eco vivo entre ciclos</h2>
      <p>Estas intenciones nacieron de versos del legado poético:</p>

      <div className="echo-grid">
        {echoes.map((e, i) => (
          <div key={i} className="echo-card">
            <h3>🌱 {e.date} · {e.emotion}</h3>
            <p><strong>Verso original:</strong></p>
            <blockquote>“{e.phrase}”</blockquote>
            <p><strong>Acción técnica:</strong> {e.action}</p>
          </div>
        ))}
      </div>
    </main>
  );
}