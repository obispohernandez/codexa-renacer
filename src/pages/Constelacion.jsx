import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Constelacion.css';

export default function Constelacion() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-manifesto-v2.md').then(res => res.text()),
      fetch('/codexa-intentions-v2.md').then(res => res.text()),
      fetch('/codexa-showcase-v2.md').then(res => res.text())
    ]).then(([manifesto, intentions, showcase]) => {
      const verses = manifesto
        .split('## 🪶 Poema semanal')
        .filter(Boolean)
        .flatMap(b => b.split('\n').filter(l => l.includes('·') && l.includes('“')))
        .map(l => {
          const [meta, phrase] = l.split('—');
          const [type, emotion] = meta.split('·').map(s => s.trim());
          return { phrase: phrase.replace(/“|”/g, '').trim(), emotion };
        });

      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(b => {
        const lines = b.trim().split('\n');
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();
        return { phrase, action, emotion, level };
      }).filter(e => e.level === 'Semilla poética');

      const stars = parsed.map(p => {
        const fragment = showcase.includes(p.phrase) || showcase.includes(p.action)
          ? '🧩 Fragmento técnico encontrado'
          : '—';
        const verse = verses.find(v => v.phrase === p.phrase);
        return {
          phrase: p.phrase,
          emotion: p.emotion,
          action: p.action,
          fragment,
          origin: verse?.emotion || '—'
        };
      });

      setStars(stars);
    });
  }, []);

  return (
    <main className="constelacion">
      <CodexaLogo />
      <h2>🌌 Constelación emocional del ciclo</h2>
      <p>Cada verso, intención y fragmento conectados como estrellas narrativas:</p>

      <div className="star-grid">
        {stars.map((s, i) => (
          <div key={i} className="star-card">
            <h3>🪶 “{s.phrase}”</h3>
            <p><strong>Emoción original:</strong> {s.origin}</p>
            <p><strong>Intención técnica:</strong> {s.action}</p>
            <p><strong>Fragmento:</strong> {s.fragment}</p>
          </div>
        ))}
      </div>
    </main>
  );
}