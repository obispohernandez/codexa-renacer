import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './PulsoVivo.css';

export default function PulsoVivo() {
  const [emotions, setEmotions] = useState([]);
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    fetch('/codexa-timeline-v2.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean);
        const counts = {};
        blocks.forEach(b => {
          const emo = b.split('\n').find(l => l.includes('Estado emocional'))?.split(':')[1]?.trim();
          if (emo) counts[emo] = (counts[emo] || 0) + 1;
        });

        const emotionColors = {
          Inspirado: '#00ffe0',
          Frustrado: '#ff4444',
          Sereno: '#88ccff',
          Determinado: '#ffd700',
          Curioso: '#00ff88',
          Gratitud: '#ff99cc',
          Esperanza: '#ccff66'
        };

        const bubbles = Object.entries(counts).map(([emotion, count]) => ({
          emotion,
          count,
          color: emotionColors[emotion] || '#999'
        }));

        setEmotions(bubbles);

        const max = bubbles.reduce((a, b) => (b.count > a.count ? b : a), { count: 0 });
        const absent = Object.keys(emotionColors).filter(e => !counts[e]);
        if (max.count >= 4) {
          setSuggestion(`🧹 Codexa sugiere restaurar. La emoción “${max.emotion}” domina el ciclo.`);
        } else if (absent.length > 0) {
          setSuggestion(`🌱 Codexa sugiere sembrar intención para explorar: ${absent.join(', ')}.`);
        } else {
          setSuggestion(`🎉 Codexa celebra tu equilibrio emocional. El ciclo respira contigo.`);
        }
      });
  }, []);

  return (
    <main className="pulso-vivo">
      <CodexaLogo />
      <h2>💠 Pulso vivo del ciclo</h2>
      <p>Cada emoción vivida pulsa contigo. Este es el latido narrativo:</p>

      <div className="pulse-bubbles">
        {emotions.map((e, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              backgroundColor: e.color,
              animationDuration: `${2 - Math.min(e.count / 10, 1.5)}s`,
              width: `${40 + e.count * 10}px`,
              height: `${40 + e.count * 10}px`
            }}
            title={`${e.emotion} · ${e.count} veces`}
          >
            {e.emotion}
          </div>
        ))}
      </div>

      <div className="pulse-suggestion">
        <h3>🔮 Sugerencia de Codexa</h3>
        <p>{suggestion}</p>
      </div>
    </main>
  );
}