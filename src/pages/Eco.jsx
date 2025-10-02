import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Eco.css';

export default function Eco() {
  const [echoes, setEchoes] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions.md').then(res => res.text()),
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text()),
      fetch('/codexa-showcase.md').then(res => res.text())
    ]).then(([intentions, manifesto, timeline, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(block => {
        const lines = block.trim().split('\n');
        const date = lines[0]?.trim();
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();

        const echo = {
          date,
          emotion,
          phrase,
          action,
          manifesto: manifesto.includes(phrase) ? extractBlock(manifesto, phrase) : null,
          timeline: timeline.includes(phrase) || timeline.includes(action) ? extractBlock(timeline, phrase || action) : null,
          showcase: showcase.includes(phrase) || showcase.includes(action) ? extractBlock(showcase, phrase || action) : null
        };

        return echo;
      });

      setEchoes(parsed);
    });
  }, []);

  const extractBlock = (text, match) => {
    const blocks = text.split('## ').filter(Boolean);
    const found = blocks.find(b => b.includes(match));
    return found ? '## ' + found.trim() : null;
  };

  return (
    <main className="eco">
      <CodexaLogo />
      <h2>🔊 Codexa eco narrativo</h2>
      <p>Cada verso tiene resonancia. Aquí están sus huellas técnicas y emocionales:</p>

      <div className="echo-grid">
        {echoes.map((e, i) => (
          <div key={i} className="echo-card">
            <h3>🪶 “{e.phrase}”</h3>
            <p>🌈 Emoción: {e.emotion}</p>
            <p>📅 Fecha: {e.date}</p>
            {e.manifesto && <details><summary>🪶 Entrada emocional</summary><pre>{e.manifesto}</pre></details>}
            {e.timeline && <details><summary>📜 Registro estructural</summary><pre>{e.timeline}</pre></details>}
            {e.showcase && <details><summary>🧩 Fragmento técnico</summary><pre>{e.showcase}</pre></details>}
          </div>
        ))}
      </div>
    </main>
  );
}