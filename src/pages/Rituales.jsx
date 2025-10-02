import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Rituales.css';

export default function Rituales() {
  const [rituals, setRituals] = useState([]);
  const [filter, setFilter] = useState('Todos');

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌟').filter(Boolean);
        const parsed = blocks.map(b => {
          const lines = b.trim().split('\n');
          const date = lines[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const type = lines[0]?.split('·')[1]?.trim();
          const emotion = lines.find(l => l.includes('Emoción activada'))?.split(':')[1]?.trim();
          const reason = lines.find(l => l.includes('Motivo'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('“'))?.replace(/🪶|“|”/g, '').trim();
          return { date, type, emotion, reason, phrase };
        });
        setRituals(parsed);
      });
  }, []);

  const filtered = filter === 'Todos'
    ? rituals
    : rituals.filter(r => r.type === filter || r.emotion === filter);

  return (
    <main className="rituales">
      <CodexaLogo />
      <h2>🕯️ Rituales activados en el ciclo</h2>
      <p>Cada gesto fue una respuesta emocional. Aquí están tus rituales preservados:</p>

      <div className="filter-buttons">
        {['Todos', 'Respiración', 'Intención', 'Restauración', 'Celebración', 'Gratitud', 'Curioso', 'Sereno', 'Determinado'].map(f => (
          <button key={f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="ritual-grid">
        {filtered.map((r, i) => (
          <div key={i} className="ritual-card">
            <h3>🌟 {r.type}</h3>
            <p><strong>Fecha:</strong> {r.date}</p>
            <p><strong>Emoción:</strong> {r.emotion}</p>
            <p><strong>Motivo:</strong> {r.reason}</p>
            <blockquote>“{r.phrase}”</blockquote>
          </div>
        ))}
      </div>
    </main>
  );
}