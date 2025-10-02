import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './PoemaSemanal.css';

export default function PoemaSemanal() {
  const [verses, setVerses] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const recent = blocks
          .map(b => {
            const date = b.split('\n')[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
            const type = b.split('\n')[0]?.includes('Ritual') ? '🌟 Ritual' :
                         b.split('\n')[0]?.includes('Respiración') ? '🫧 Respiración' :
                         b.split('\n')[0]?.includes('Intención') ? '🌱 Intención' :
                         b.split('\n')[0]?.includes('Restauración') ? '🧹 Restauración' :
                         b.split('\n')[0]?.includes('Celebración') ? '🎉 Celebración' : '📜 Acción';
            const emotion = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
            const phrase = b.split('\n').find(l => l.includes('“'))?.replace(/🪶|“|”/g, '').trim();
            return { date, type, emotion, phrase };
          })
          .filter(e => e.date >= getSevenDaysAgo())
          .reverse();

        setVerses(recent);
      });
  }, []);

  const getSevenDaysAgo = () => {
    const d = new Date();
    d.setDate(d.getDate() - 6);
    return d.toISOString().split('T')[0];
  };

  return (
    <main className="poema-semanal">
      <CodexaLogo />
      <h2>🪶 Poema semanal del ciclo</h2>
      <p>Versos vividos entre {getSevenDaysAgo()} y {new Date().toISOString().split('T')[0]}:</p>

      <div className="poem-block">
        {verses.map((v, i) => (
          <p key={i} className="poem-line">
            {v.type} · {v.emotion} · {v.date} — “{v.phrase}”
          </p>
        ))}
      </div>
    </main>
  );
}