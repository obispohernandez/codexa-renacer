import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Florece.css';

export default function Florece() {
  const [flowers, setFlowers] = useState([]);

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
        const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
      const missing = [];
if (!f.petals.emotion) missing.push('entrada emocional');
if (!f.petals.structure) missing.push('registro estructural');
if (!f.petals.fragment) missing.push('fragmento técnico');

const suggestion = missing.length > 0
  ? `🌟 Sugerencia: Completa ${missing.join(', ')}.`
  : `✅ Todos los pétalos están florecidos.`;  

        const foundInManifesto = manifesto.includes(phrase);
        const foundInTimeline = timeline.includes(phrase) || timeline.includes(action);
        const foundInShowcase = showcase.includes(phrase) || showcase.includes(action);
        const handleActivate = async (type, intention) => {
  const res = await fetch('/save-intention', {
    method: 'POST',
    body: JSON.stringify(intention),
    headers: { 'Content-Type': 'application/json' }
  });

  if (res.ok) {
    alert(`✅ ${type} activado. Codexa lo ha registrado.`);
  } else {
    alert(`❌ Error al activar ${type}.`);
  }
};

        return {
          date,
          phrase,
          action,
          petals: {
            emotion: foundInManifesto,
            structure: foundInTimeline,
            fragment: foundInShowcase
          }
        };
      });

      setFlowers(parsed);
    });
  }, []);

  return (
    <main className="florece">
      <CodexaLogo />
      <h2>🌸 Codexa florece contigo</h2>
      <p>Cada intención germinada ha dejado huella. Aquí está su impacto:</p>
<p className="suggestion">{suggestion}</p>
      <div className="flower-grid">
        {flowers.map((f, i) => (
          <div key={i} className="flower-card">
            <h3>🌱 {f.date}</h3>
            <blockquote>“{f.phrase}”</blockquote>
            <p>🔧 {f.action}</p>
            <div className="petal-status">
              <p>🪶 Emoción: {f.petals.emotion ? 'Registrada' : 'Pendiente'}</p>
              <p>📜 Estructura: {f.petals.structure ? 'Registrada' : 'Pendiente'}</p>
              <p>🧩 Fragmento: {f.petals.fragment ? 'Registrado' : 'Pendiente'}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
{!f.petals.fragment && (
  <button onClick={() => handleActivate('Fragmento técnico', f)}>
    🌱 Activar fragmento técnico
  </button>
)}
{!f.petals.emotion && (
  <button onClick={() => handleActivate('Entrada emocional', f)}>
    🌱 Activar entrada emocional
  </button>
)}
{!f.petals.structure && (
  <button onClick={() => handleActivate('Registro estructural', f)}>
    🌱 Activar registro estructural
  </button>
)}