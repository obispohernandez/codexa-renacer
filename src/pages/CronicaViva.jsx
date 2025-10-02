import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './CronicaViva.css';

export default function CronicaViva() {
  const [chapters, setChapters] = useState({});

  useEffect(() => {
    fetch('/codexa-intentions-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌱').filter(Boolean);
        const grouped = {};

        blocks.forEach(b => {
          const lines = b.trim().split('\n');
          const date = lines[0]?.trim();
          const week = date?.slice(0, 7); // YYYY-MM
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
          const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
          const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();

          if (level === 'Semilla poética') {
            if (!grouped[week]) grouped[week] = [];
            grouped[week].push({ date, emotion, phrase, action });
          }
        });

        setChapters(grouped);
      });
  }, []);

  return (
    <main className="cronica-viva">
      <CodexaLogo />
      <h2>📖 Crónica viva entre generaciones</h2>
      <p>Cada intención nacida del legado poético se convierte en capítulo emocional:</p>

      <div className="chapter-grid">
        {Object.entries(chapters).map(([week, entries], i) => (
          <details key={i} open>
            <summary>📅 Semana {week}</summary>
            <div className="chapter-block">
              {entries.map((e, j) => (
                <div key={j} className="entry-card">
                  <p><strong>{e.date} · {e.emotion}</strong></p>
                  <p>🪶 Verso original: “{e.phrase}”</p>
                  <p>🔧 Acción técnica: {e.action}</p>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}