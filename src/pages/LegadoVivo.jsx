import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './LegadoVivo.css';

export default function LegadoVivo() {
  const [poems, setPoems] = useState([]);

  useEffect(() => {
    fetch('/codexa-manifesto-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🪶 Poema semanal').filter(Boolean);
        const parsed = blocks.map(b => {
          const lines = b.trim().split('\n');
          const date = lines[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const range = lines.find(l => l.includes('Ciclo emocional'))?.split('entre')[1]?.trim();
          const verses = lines.slice(2).filter(l => l.includes('“')).map(l => l.trim());
          return { date, range, verses };
        });
        setPoems(parsed.reverse()); // Más reciente primero
      });
  }, []);

  return (
    <main className="legado-vivo">
      <CodexaLogo />
      <h2>📖 Legado vivo del ciclo</h2>
      <p>Poemas semanales preservados como capítulos líricos:</p>

      <div className="poem-grid">
        {poems.map((p, i) => (
          <div key={i} className="poem-card">
            <h3>🪶 Semana cerrada el {p.date}</h3>
            <p><em>{p.range}</em></p>
            {p.verses.map((v, j) => (
              <p key={j} className="poem-line">{v}</p>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}