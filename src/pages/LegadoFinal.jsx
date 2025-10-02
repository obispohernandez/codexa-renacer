import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './LegadoFinal.css';

export default function LegadoFinal() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const filtered = blocks.filter(b => b.includes('📜 Fragmento cosechado')).map(b => {
          const date = b.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const emotion = b.match(/Emoción.*?:\s*(.*)/)?.[1]?.trim();
          const action = b.match(/Acción.*?:\s*(.*)/)?.[1]?.trim();
          const phrase = b.match(/“(.*?)”/)?.[1]?.trim();
          return { date, emotion, action, phrase };
        });
        setEntries(filtered.reverse());
      });
  }, []);

  return (
    <main className="legado-final">
      <CodexaLogo />
      <h2>📜 Legado final del ciclo</h2>
      <p>Estos fragmentos fueron cosechados como parte de tu historia técnica y emocional:</p>

      <div className="entry-grid">
        {entries.map((e, i) => (
          <div key={i} className="entry-card">
            <h3>{e.date} · {e.emotion}</h3>
            <p><strong>Verso:</strong> “{e.phrase}”</p>
            <p><strong>Acción:</strong> {e.action}</p>
          </div>
        ))}
      </div>
    </main>
  );
}