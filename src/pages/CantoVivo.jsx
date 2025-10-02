import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './CantoVivo.css';

export default function CantoVivo() {
  const [verses, setVerses] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const parsed = blocks.map(b => {
          const date = b.split('\n')[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const type = b.split('\n')[0]?.includes('Ritual') ? '🌟 Ritual' :
                       b.split('\n')[0]?.includes('Respiración') ? '🫧 Respiración' :
                       b.split('\n')[0]?.includes('Intención') ? '🌱 Intención' :
                       b.split('\n')[0]?.includes('Restauración') ? '🧹 Restauración' :
                       b.split('\n')[0]?.includes('Celebración') ? '🎉 Celebración' : '📜 Acción';
          const emotion = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          const phrase = b.split('\n').find(l => l.includes('“'))?.replace(/🪶|“|”/g, '').trim();
          return { date, type, emotion, phrase };
        });
        setVerses(parsed.reverse()); // Mostrar del más reciente al más antiguo
      });
  }, []);

  return (
    <main className="canto-vivo">
      <CodexaLogo />
      <h2>🎙️ Canto vivo del ciclo</h2>
      <p>Codexa recita tu historia como poema emocional diario:</p>

      <div className="verse-grid">
        {verses.map((v, i) => (
          <div key={i} className="verse-block">
            <h3>{v.type} · {v.emotion} · {v.date}</h3>
            <p className="verse-line">“{v.phrase}”</p>
          </div>
        ))}
      </div>
    </main>
  );
}