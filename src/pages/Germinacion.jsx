import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Germinacion.css';

export default function Germinacion() {
  const [seeds, setSeeds] = useState([]);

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

        let state = '🌱 Sembrada';
        if (showcase.includes(phrase) || showcase.includes(action)) {
          state = showcase.includes(phrase) && showcase.includes(action)
            ? '🌸 Florecida'
            : '🌿 Brotando';
        }

        return { date, phrase, action, emotion, state, level };
      }).filter(e => e.level === 'Semilla poética');

      setSeeds(parsed);
    });
  }, []);

  return (
    <main className="germinacion">
      <CodexaLogo />
      <h2>🌿 Germinación de semillas poéticas</h2>
      <p>Estas intenciones están creciendo en Codexa. Aquí está su estado actual:</p>

      <div className="seed-grid">
        {seeds.map((s, i) => (
          <div key={i} className="seed-card">
            <h3>{s.state} · {s.emotion}</h3>
            <p><strong>Fecha:</strong> {s.date}</p>
            <p><strong>Verso:</strong> “{s.phrase}”</p>
            <p><strong>Acción:</strong> {s.action}</p>
          </div>
        ))}
      </div>
    </main>
  );
}