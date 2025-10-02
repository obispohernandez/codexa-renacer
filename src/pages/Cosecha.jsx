import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Cosecha.css';

export default function Cosecha() {
  const [fragments, setFragments] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions-v2.md').then(res => res.text()),
      fetch('/codexa-showcase-v2.md').then(res => res.text())
    ]).then(([intentions, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(b => {
        const lines = b.trim().split('\n');
        const date = lines[0]?.trim();
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();

        const isFlourished = showcase.includes(phrase) && showcase.includes(action);
        const fragment = isFlourished ? phrase || action : null;

        return isFlourished && level === 'Semilla poética'
          ? { date, phrase, action, emotion, fragment }
          : null;
      }).filter(Boolean);

      setFragments(parsed);
    });
  }, []);

  const toggleSelect = (index) => {
    setSelected(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleHarvest = () => {
    const harvested = selected.map(i => fragments[i]);
    // Aquí se ejecutaría el script `registerHarvest.js` para guardar en timeline y legado
    alert(`🌾 ${harvested.length} fragmentos cosechados. Codexa ha registrado tu legado técnico.`);
    setSelected([]);
  };

  return (
    <main className="cosecha">
      <CodexaLogo />
      <h2>🌾 Cosecha del ciclo</h2>
      <p>Selecciona los fragmentos que deseas preservar como legado técnico:</p>

      <div className="fragment-grid">
        {fragments.map((f, i) => (
          <div
            key={i}
            className={`fragment-card ${selected.includes(i) ? 'selected' : ''}`}
            onClick={() => toggleSelect(i)}
          >
            <h3>{f.emotion} · {f.date}</h3>
            <p><strong>Verso:</strong> “{f.phrase}”</p>
            <p><strong>Acción:</strong> {f.action}</p>
            <p><strong>Fragmento:</strong> {f.fragment}</p>
          </div>
        ))}
      </div>

      {selected.length > 0 && (
        <button className="harvest-button" onClick={handleHarvest}>
          🌾 Cosechar {selected.length} fragmentos
        </button>
      )}
    </main>
  );
}