import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Jardin.css';

export default function Jardin() {
  const [flowers, setFlowers] = useState([]);
  const [filter, setFilter] = useState('Todas');

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions.md').then(res => res.text()),
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text()),
      fetch('/codexa-showcase.md').then(res => res.text())
    ]).then(([intentions, manifesto, timeline, showcase]) => {
      const blocks = intentions.split('## 🌱').filter(Boolean);
      const parsed = blocks.map(block => {
        const lines = block.trim().split('\n');
        const date = lines[0]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();

        const petals = {
          emotion: manifesto.includes(phrase),
          structure: timeline.includes(phrase) || timeline.includes(action),
          fragment: showcase.includes(phrase) || showcase.includes(action)
        };
        const summary = {
  byWeek: {},
  byEmotion: {},
  byType: { emocional: 0, estructural: 0, fragmento: 0 }
};

flowers.forEach(f => {
  const week = f.date?.slice(0, 7); // YYYY-MM
  summary.byWeek[week] = (summary.byWeek[week] || 0) + 1;
  summary.byEmotion[f.emotion] = (summary.byEmotion[f.emotion] || 0) + 1;
  if (f.petals.emotion) summary.byType.emocional += 1;
  if (f.petals.structure) summary.byType.estructural += 1;
  if (f.petals.fragment) summary.byType.fragmento += 1;
});

        return { date, emotion, phrase, action, petals };
      });

      setFlowers(parsed);
    });
  }, []);
  <div className="garden-summary">
  <h3>📊 Ritmo de floración</h3>
  <p><strong>Por semana:</strong></p>
  <ul>
    {Object.entries(summary.byWeek).map(([week, count]) => (
      <li key={week}>{week}: {count} intenciones</li>
    ))}
  </ul>
  <p><strong>Por emoción:</strong></p>
  <ul>
    {Object.entries(summary.byEmotion).map(([emo, count]) => (
      <li key={emo}>{emo}: {count}</li>
    ))}
  </ul>
  <p><strong>Por tipo:</strong></p>
  <ul>
    <li>🪶 Emocionales: {summary.byType.emocional}</li>
    <li>📜 Estructurales: {summary.byType.estructural}</li>
    <li>🧩 Fragmentos técnicos: {summary.byType.fragmento}</li>
  </ul>
</div>

  const filtered = filter === 'Todas'
    ? flowers
    : flowers.filter(f => f.emotion === filter);

  return (
    <main className="jardin">
      <CodexaLogo />
      <h2>🌼 Jardín narrativo de Codexa</h2>
      <p>Cada flor representa una intención que floreció en tu historia.</p>

      <div className="filter-buttons">
        {['Todas', 'Inspirado', 'Curioso', 'Frustrado', 'Sereno', 'Determinado'].map(e => (
          <button key={e} onClick={() => setFilter(e)}>{e}</button>
        ))}
      </div>

      <div className="flower-grid">
        {filtered.map((f, i) => (
          <div key={i} className="flower-card">
            <h3>🌸 {f.date}</h3>
            <p><strong>Emoción:</strong> {f.emotion}</p>
            <blockquote>“{f.phrase}”</blockquote>
            <p>🔧 {f.action}</p>
            <div className="petal-status">
              <p>🪶 Emoción: {f.petals.emotion ? '✅' : '❌'}</p>
              <p>📜 Estructura: {f.petals.structure ? '✅' : '❌'}</p>
              <p>🧩 Fragmento: {f.petals.fragment ? '✅' : '❌'}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
