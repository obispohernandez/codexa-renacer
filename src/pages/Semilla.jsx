import React, { useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Semilla.css';

export default function Semilla() {
  const [verse, setVerse] = useState('');
  const [emotion, setEmotion] = useState('');
  const [action, setAction] = useState('');

  const handleSubmit = async () => {
    if (!verse || !emotion) return alert('Por favor completa el verso y la emoción.');

    const res = await fetch('/save-intention', {
      method: 'POST',
      body: JSON.stringify({
        date: new Date().toISOString().split('T')[0],
        role: 'Semilla directa',
        emotion,
        level: 'Semilla poética',
        phrase: verse,
        action: action || `Transformar el verso en acción técnica: "${verse}"`,
        type: 'Entrada emocional'
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (res.ok) {
      alert('🌱 Verso sembrado como intención. Codexa ha recibido tu semilla.');
      setVerse('');
      setEmotion('');
      setAction('');
    } else {
      alert('❌ Error al registrar la semilla.');
    }
  };

  return (
    <main className="semilla">
      <CodexaLogo />
      <h2>🌱 Sembrar nueva intención desde verso</h2>
      <p>Escribe un verso y elige la emoción que lo activa. Codexa lo convertirá en intención técnica:</p>

      <div className="form-block">
        <textarea
          placeholder="Escribe tu verso aquí..."
          value={verse}
          onChange={e => setVerse(e.target.value)}
        />
        <select value={emotion} onChange={e => setEmotion(e.target.value)}>
          <option value="">Selecciona emoción</option>
          <option value="Inspirado">Inspirado</option>
          <option value="Frustrado">Frustrado</option>
          <option value="Sereno">Sereno</option>
          <option value="Determinado">Determinado</option>
          <option value="Curioso">Curioso</option>
          <option value="Gratitud">Gratitud</option>
          <option value="Esperanza">Esperanza</option>
        </select>
        <input
          type="text"
          placeholder="Acción sugerida (opcional)"
          value={action}
          onChange={e => setAction(e.target.value)}
        />
        <button onClick={handleSubmit}>🌱 Sembrar intención</button>
      </div>
    </main>
  );
}