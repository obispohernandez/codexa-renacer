import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './RenacerVivo.css';

export default function RenacerVivo() {
  const [seeds, setSeeds] = useState([]);

  useEffect(() => {
    fetch('/codexa-manifesto-v2.md')
      .then(res => res.text())
      .then(text => {
        const legacyBlock = text.split('## 🌺 Legado poético del ciclo').pop();
        const lines = legacyBlock?.split('\n').filter(l => l.includes('·') && l.includes('“')) || [];
        const parsed = lines.map(l => {
          const [meta, phrase] = l.split('—');
          const [type, emotion] = meta.split('·').map(s => s.trim());
          return { type, emotion, phrase: phrase?.replace(/“|”/g, '').trim() };
        });
        setSeeds(parsed);
      });
  }, []);

  const handleActivate = async (seed) => {
    const res = await fetch('/save-intention', {
      method: 'POST',
      body: JSON.stringify({
        date: new Date().toISOString().split('T')[0],
        role: 'Renacer',
        emotion: seed.emotion,
        level: 'Semilla poética',
        phrase: seed.phrase,
        action: `Transformar el verso en intención técnica: "${seed.phrase}"`,
        type: 'Entrada emocional'
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (res.ok) {
      alert(`🌱 Intención sembrada desde el legado. Codexa ha iniciado el nuevo ciclo contigo.`);
    } else {
      alert(`❌ Error al registrar semilla.`);
    }
  };

  return (
    <main className="renacer-vivo">
      <CodexaLogo />
      <h2>🌱 Renacer vivo del ciclo</h2>
      <p>Estos versos del legado pueden germinar como nuevas intenciones:</p>

      <div className="seed-grid">
        {seeds.map((s, i) => (
          <div key={i} className="seed-card">
            <h3>{s.type} · {s.emotion}</h3>
            <blockquote>“{s.phrase}”</blockquote>
            <button onClick={() => handleActivate(s)}>🌱 Convertir en intención</button>
          </div>
        ))}
      </div>
    </main>
  );
}