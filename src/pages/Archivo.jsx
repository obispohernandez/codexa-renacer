import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Archivo.css';

export default function Archivo() {
  const [archive, setArchive] = useState({});

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions.md').then(res => res.text()),
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text()),
      fetch('/codexa-showcase.md').then(res => res.text())
    ]).then(([intentions, manifesto, timeline, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const grouped = {};

      blocks.forEach(block => {
        const lines = block.trim().split('\n');
        const date = lines[0]?.trim();
        const year = date?.slice(0, 4);
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();

        const entry = {
          date,
          phrase,
          action,
          emotion: lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim(),
          manifesto: manifesto.includes(phrase),
          timeline: timeline.includes(phrase) || timeline.includes(action),
          showcase: showcase.includes(phrase) || showcase.includes(action)
        };

        if (!grouped[year]) grouped[year] = [];
        grouped[year].push(entry);
      });

      setArchive(grouped);
    });
  }, []);

  return (
    <main className="archivo">
      <CodexaLogo />
      <h2>📁 Archivo narrativo anual</h2>
      <p>Cada año guarda sus ecos. Aquí están tus huellas por ciclo:</p>

      <div className="year-grid">
        {Object.entries(archive).map(([year, entries], i) => (
          <details key={i} open>
            <summary>📅 {year}</summary>
            <div className="year-block">
              {entries.map((e, j) => (
                <div key={j} className="entry-card">
                  <h4>🪶 “{e.phrase}”</h4>
                  <p>🌈 Emoción: {e.emotion}</p>
                  <p>🔧 Acción: {e.action}</p>
                  <p>🪶 Manifesto: {e.manifesto ? '✅' : '❌'}</p>
                  <p>📜 Timeline: {e.timeline ? '✅' : '❌'}</p>
                  <p>🧩 Fragmento: {e.showcase ? '✅' : '❌'}</p>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}