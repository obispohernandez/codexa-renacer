import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Floracion.css';

export default function Floracion() {
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions-v2.md').then(res => res.text()),
      fetch('/codexa-showcase-v2.md').then(res => res.text())
    ]).then(([intentions, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(b => {
        const lines = b.trim().split('\n');
        const date = lines[0]?.trim();
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();

        const isFlourished = showcase.includes(phrase) && showcase.includes(action);

        return isFlourished && level === 'Semilla poética'
          ? { date, phrase, action, emotion }
          : null;
      }).filter(Boolean);

      setFlowers(parsed);
    });
  }, []);

  return (
    <main className="floracion">
      <CodexaLogo />
      <h2>🌸 Floración del ciclo</h2>
      <p>Estas semillas poéticas han florecido como fragmentos técnicos completos:</p>

      <div className="flower-grid">
        {flowers.map((f, i) => (
          <div key={i} className="flower-card">
            <h3>🌸 {f.emotion} · {f.date}</h3>
            <p><strong>Verso:</strong> “{f.phrase}”</p>
            <p><strong>Acción:</strong> {f.action}</p>
          </div>
        ))}
      </div>
    </main>
  );
}