import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Raiz.css';

export default function Raiz() {
  const [roots, setRoots] = useState({});

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions-v2.md').then(res => res.text()),
      fetch('/codexa-showcase-v2.md').then(res => res.text())
    ]).then(([intentions, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(b => {
        const lines = b.trim().split('\n');
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();
        return { phrase, action, emotion, level };
      }).filter(e => e.level === 'Semilla poética');

      const grouped = {};
      parsed.forEach(p => {
        const fragment = showcase.includes(p.phrase) || showcase.includes(p.action)
          ? p.phrase || p.action
          : null;
        if (!grouped[p.emotion]) grouped[p.emotion] = [];
        grouped[p.emotion].push({
          phrase: p.phrase,
          action: p.action,
          fragment: fragment ? fragment.slice(0, 160) + '...' : '—'
        });
      });

      setRoots(grouped);
    });
  }, []);

  return (
    <main className="raiz">
      <CodexaLogo />
      <h2>🌱 Raíz emocional del ciclo</h2>
      <p>Cada emoción que dio origen a fragmentos técnicos, agrupada como raíz narrativa:</p>

      <div className="root-grid">
        {Object.entries(roots).map(([emotion, entries], i) => (
          <details key={i} open>
            <summary>🌈 {emotion}</summary>
            <div className="root-block">
              {entries.map((e, j) => (
                <div key={j} className="root-card">
                  <p>🪶 Verso: “{e.phrase}”</p>
                  <p>🔧 Acción: {e.action}</p>
                  <p>🧩 Fragmento: {e.fragment}</p>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}