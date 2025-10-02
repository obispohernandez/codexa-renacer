import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Pulso.css';

export default function Pulso() {
  const [data, setData] = useState([]);
  

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const parsed = blocks.map(b => {
          const date = b.split('\n')[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const emotion = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          return { date, emotion };
        });
        setData(parsed);
      });
  }, []);

  const emotionColors = {
    Inspirado: '#00ffe0',
    Frustrado: '#ff4444',
    Sereno: '#88ccff',
    Determinado: '#ffd700',
    Curioso: '#00ff88',
    Gratitud: '#ff99cc',
    Esperanza: '#ccff66'
  };

  return (
    <main className="pulso">
      <CodexaLogo />
      <h2>💓 Pulso emocional del ciclo</h2>
      <p>Este es el ritmo emocional que Codexa ha vivido contigo:</p>

      <div className="pulse-graph">
        {data.map((d, i) => (
          <div
            key={i}
            className="pulse-bar"
            style={{
              backgroundColor: emotionColors[d.emotion] || '#999',
              height: '60px',
              animationDelay: `${i * 0.1}s`
            }}
            title={`${d.date} · ${d.emotion}`}
          />
        ))}
      </div>
    </main>
  );
}