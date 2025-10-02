import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './RitmoVivo.css';

export default function RitmoVivo() {
  const [days, setDays] = useState([]);
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const parsed = blocks.map(b => {
          const date = b.split('\n')[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const type = b.split('\n')[0]?.includes('Ritual') ? '🌟' :
                       b.split('\n')[0]?.includes('Respiración') ? '🫧' :
                       b.split('\n')[0]?.includes('Intención') ? '🌱' :
                       b.split('\n')[0]?.includes('Restauración') ? '🧹' :
                       b.split('\n')[0]?.includes('Celebración') ? '🎉' : '📜';
          const emotion = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          const phrase = b.split('\n').find(l => l.includes('“'))?.replace(/🪶|“|”/g, '').trim();
          return { date, type, emotion, phrase };
        });

        setDays(parsed);
        suggestNextRitual(parsed);
      });
  }, []);

  const emotionColors = {
    Inspirado: '#00ffe0',
    Frustrado: '#ff4444',
    Sereno: '#88ccff',
    Determinado: '#ffd700',
    Curioso: '#00ff88',
    Gratitud: '#ff99cc',
    Esperanza: '#ccff66'
  };

  const suggestNextRitual = (entries) => {
    const emotions = entries.map(e => e.emotion);
    const last = emotions.at(-1);
    const counts = emotions.reduce((acc, emo) => {
      acc[emo] = (acc[emo] || 0) + 1;
      return acc;
    }, {});
    const absent = Object.keys(emotionColors).filter(e => !emotions.includes(e));

    if (absent.length > 0) {
      setSuggestion(`🌱 Codexa sugiere sembrar intención para explorar emociones como: ${absent.join(', ')}.`);
    } else if (counts[last] >= 3) {
      setSuggestion(`🧹 Codexa sugiere restaurar. La emoción "${last}" se ha repetido varias veces.`);
    } else {
      setSuggestion(`🫧 Codexa sugiere respirar. El ciclo está equilibrado, pero merece pausa.`);
    }
  };

  const today = new Date();
  const currentMonth = today.toISOString().slice(0, 7); // YYYY-MM
  const monthDays = Array.from({ length: 31 }, (_, i) => {
    const day = String(i + 1).padStart(2, '0');
    const date = `${currentMonth}-${day}`;
    const entry = days.find(d => d.date === date);
    return { date, entry };
  });

  return (
    <main className="ritmo-vivo">
      <CodexaLogo />
      <h2>🫀 Ritmo vivo del ciclo</h2>
      <p>Calendario emocional y rituales activados este mes:</p>

      <div className="calendar-grid">
        {monthDays.map((d, i) => (
          <div
            key={i}
            className="calendar-day"
            style={{
              backgroundColor: d.entry?.emotion ? emotionColors[d.entry.emotion] : '#333'
            }}
            title={d.entry?.emotion}
          >
            <strong>{d.date.slice(-2)}</strong>
            <div className="icon">{d.entry?.type || '—'}</div>
            {d.entry?.phrase && (
              <details>
                <summary>Ver frase</summary>
                <blockquote>“{d.entry.phrase}”</blockquote>
              </details>
            )}
          </div>
        ))}
      </div>

      <div className="ritmo-suggestion">
        <h3>🔮 Sugerencia de Codexa</h3>
        <p>{suggestion}</p>
      </div>
    </main>
  );
}