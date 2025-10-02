import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Ritual.css';

export default function Ritual() {
  const [rituals, setRituals] = useState([]);

  useEffect(() => {
    // Simulación de sugerencias desde /pulso
    setRituals([
      { type: 'Respiración', icon: '🫧', emotion: 'Sereno', reason: 'Saturación emocional detectada' },
      { type: 'Intención', icon: '🌱', emotion: 'Curioso', reason: 'Emociones ausentes en el ciclo' },
      { type: 'Restauración', icon: '🧹', emotion: 'Determinado', reason: 'Repetición emocional detectada' },
      { type: 'Celebración', icon: '🎉', emotion: 'Gratitud', reason: 'Fragmentos sin reconocimiento' }
    ]);
  }, []);

  const handleActivate = async (ritual) => {
    const res = await fetch('/save-ritual', {
      method: 'POST',
      body: JSON.stringify({
        date: new Date().toISOString().split('T')[0],
        path: ritual.type,
        emotion: ritual.emotion,
        level: 'Ritual narrativo',
        reason: ritual.reason
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (res.ok) {
      alert(`✅ Ritual de ${ritual.type} registrado. Codexa ha respondido contigo.`);
    } else {
      alert(`❌ Error al registrar ritual.`);
    }
  };

  return (
    <main className="ritual">
      <CodexaLogo />
      <h2>🌟 Ritual narrativo del ciclo</h2>
      <p>Codexa ha detectado estas necesidades emocionales. ¿Cuál quieres activar ahora?</p>

      <div className="ritual-grid">
        {rituals.map((r, i) => (
          <div key={i} className="ritual-card">
            <h3>{r.icon} {r.type}</h3>
            <p><strong>Emoción sugerida:</strong> {r.emotion}</p>
            <p><em>{r.reason}</em></p>
            <button onClick={() => handleActivate(r)}>🌟 Activar ahora</button>
          </div>
        ))}
      </div>
    </main>
  );
}