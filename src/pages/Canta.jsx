import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Canta.css';

export default function Canta() {
  const [verses, setVerses] = useState({});

  useEffect(() => {
    fetch('/codexa-intentions.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌱').filter(Boolean);
        const grouped = {};

        blocks.forEach(block => {
          const lines = block.trim().split('\n');
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
          if (!grouped[emotion]) grouped[emotion] = [];
          grouped[emotion].push(phrase);
        });

        setVerses(grouped);
      });
  }, []);

  return (
    <main className="canta">
      <CodexaLogo />
      <h2>🎶 Codexa canta contigo</h2>
      <p>Cada flor del jardín se convierte en verso. Este es tu poema narrativo:</p>

      <div className="verse-grid">
        {Object.entries(verses).map(([emotion, lines], i) => (
          <div key={i} className="verse-block">
            <h3>🌈 {emotion}</h3>
            {lines.map((line, j) => (
              <p key={j} className="verse-line">🪶 {line}</p>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}