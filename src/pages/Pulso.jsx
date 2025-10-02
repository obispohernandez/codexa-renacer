import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Pulso.css';

export default function Pulso() {
  const [data, setData] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const parsed = blocks.map(b => {
          const date = b.split('\n')[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0];
          const emotion = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          return { date, emotion, block: b.trim() };
        });

        setData(parsed);
        analyzePulse(parsed);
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

  const analyzePulse = (entries) => {
    const allEmotions = Object.keys(emotionColors);
    const emotionCounts = {};
    const missingDays = [];
    const repeated = [];
    const seenEmotions = new Set();

    entries.forEach((d, i) => {
      if (!d.date || !d.emotion) missingDays.push(d.date);
      emotionCounts[d.emotion] = (emotionCounts[d.emotion] || 0) + 1;
      seenEmotions.add(d.emotion);

      if (
        i >= 2 &&
        entries[i].emotion === entries[i - 1].emotion &&
        entries[i].emotion === entries[i - 2].emotion
      ) {
        repeated.push(d.emotion);
      }
    });

    const absentEmotions = allEmotions.filter(e => !seenEmotions.has(e));
    const suggestions = [];

    if (missingDays.length > 0) {
      suggestions.push(`📭 ${missingDays.length} días sin emoción registrada. Codexa sugiere 🫧 respirar.`);
    }

    if (repeated.length > 0) {
      const uniqueRepeated = [...new Set(repeated)];
      suggestions.push(`🔁 Emoción repetida: ${uniqueRepeated.join(', ')}. Codexa sugiere 🧹 restaurar.`);
    }

    if (absentEmotions.length > 0) {
      suggestions.push(`🕳️ Emociones no vividas: ${absentEmotions.join(', ')}. Codexa sugiere 🌱 sembrar intención.`);
    }

    setSuggestions(suggestions);
  };

  return (
    <main className="pulso">
      <CodexaLogo />
      <h2>💓 Pulso emocional del ciclo</h2>
      <p>Este es el ritmo emocional que Codexa ha vivido contigo:</p>

      <div className="pulse-graph">
        {data.map((d, i) => (
          <div
            key={i}
            className="pulse-bar"
            style={{
              backgroundColor: emotionColors[d.emotion] || '#999',
              height: '60px',
              animationDelay: `${i * 0.1}s`
            }}
            title={`${d.date} · ${d.emotion}`}
          />
        ))}
      </div>

      {suggestions.length > 0 && (
        <div className="pulse-suggestions">
          <h3>🧠 Sugerencias de regulación emocional</h3>
          {suggestions.map((s, i) => (
            <p key={i}>{s}</p>
          ))}
        </div>
      )}
    </main>
  );
}