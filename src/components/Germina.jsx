import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Germina.css';

export default function Germina() {
  const [intentions, setIntentions] = useState([]);
  const [converted, setConverted] = useState([]);

  useEffect(() => {
    fetch('/codexa-intentions.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌱').filter(Boolean);
        const parsed = blocks.map(block => {
          const lines = block.trim().split('\n');
          const date = lines[0]?.trim();
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
          const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
          return { date, emotion, phrase, action };
        });
        setIntentions(parsed);
      });
  }, []);

  const handleConvert = (type, i) => {
    setConverted([...converted, { index: i, type }]);
    // Aquí podrías activar un script que registre la intención en el archivo correspondiente
  };

  return (
    <main className="germina">
      <CodexaLogo />
      <h2>🌱 Codexa germina contigo</h2>
      <p>Cada intención puede convertirse en acción. Elige cómo quieres que florezca:</p>

      <div className="seed-grid">
        {intentions.map((int, i) => (
          <div key={i} className="seed-card">
            <h3>🌱 {int.date}</h3>
            <p>💠 Emoción: {int.emotion}</p>
            <blockquote>“{int.phrase}”</blockquote>
            <p>🔧 {int.action}</p>

            {!converted.find(c => c.index === i) ? (
              <div className="convert-buttons">
                <button onClick={() => handleConvert('fragment', i)}>🌿 Fragmento técnico</button>
                <button onClick={() => handleConvert('emotion', i)}>🪶 Entrada emocional</button>
                <button onClick={() => handleConvert('timeline', i)}>📜 Registro estructural</button>
              </div>
            ) : (
              <p className="converted-note">✅ Convertido en {converted.find(c => c.index === i).type}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}