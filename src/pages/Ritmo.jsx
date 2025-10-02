import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Ritmo.css';

export default function Ritmo() {
  const [days, setDays] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const parsed = blocks.map(b => {
          const lines = b.trim().split('\n');
          const date = lines[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const emotion = lines.find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          const type = lines[0]?.includes('Respiración') ? '🫧' :
                       lines[0]?.includes('Intención') ? '🌱' :
                       lines[0]?.includes('Restauración') ? '🧹' :
                       lines[0]?.includes('Celebración') ? '🎉' :
                       lines[0]?.includes('Ritual') ? '🌅' : '📜';
          return { date, emotion, type, block: b.trim() };
        });
        setDays(parsed);
      });
  }, []);

  const today = new Date();
  const currentMonth = today.toISOString().slice(0, 7); // YYYY-MM
  const monthDays = Array.from({ length: 31 }, (_, i) => {
    const day = String(i + 1).padStart(2, '0');
    const date = `${currentMonth}-${day}`;
    const entry = days.find(d => d.date === date);
    return { date, entry };
  });

  return (
    <main className="ritmo">
      <CodexaLogo />
      <h2>📆 Ritmo narrativo del ciclo</h2>
      <p>Cada día es un latido. Aquí está el pulso de tu historia este mes:</p>

      <div className="calendar-grid">
        {monthDays.map((d, i) => (
          <div key={i} className="calendar-day">
            <strong>{d.date.slice(-2)}</strong>
            <div className="icon">{d.entry?.type || '—'}</div>
            {d.entry && (
              <details>
                <summary>Ver detalle</summary>
                <pre>{d.entry.block}</pre>
              </details>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}