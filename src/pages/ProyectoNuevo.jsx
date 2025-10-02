import React, { useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './ProyectoNuevo.css';

export default function ProyectoNuevo() {
  const [name, setName] = useState('');
  const [emotion, setEmotion] = useState('');
  const [verse, setVerse] = useState('');
  const [intention, setIntention] = useState('');

  const handleSubmit = async () => {
    if (!name || !emotion || !intention) return alert('Completa todos los campos esenciales.');

    const res = await fetch('/save-intention', {
      method: 'POST',
      body: JSON.stringify({
        date: new Date().toISOString().split('T')[0],
        role: 'Proyecto nuevo',
        emotion,
        level: 'Inicio de ciclo',
        phrase: verse || `Inicio del proyecto "${name}"`,
        action: intention,
        type: 'Entrada emocional'
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (res.ok) {
      alert(`🌱 Proyecto "${name}" iniciado. Codexa ha sembrado el primer gesto.`);
      setName('');
      setEmotion('');
      setVerse('');
      setIntention('');
    } else {
      alert('❌ Error al registrar el proyecto.');
    }
  };

  return (
    <main className="proyecto-nuevo">
      <CodexaLogo />
      <h2>🌱 Iniciar nuevo proyecto</h2>
      <p>Nombrar, emocionar y sembrar el primer gesto de tu próximo ciclo:</p>

      <div className="form-block">
        <input
          type="text"
          placeholder="Nombre del proyecto"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <select value={emotion} onChange={e => setEmotion(e.target.value)}>
          <option value="">Selecciona emoción</option>
          <option value="Inspirado">Inspirado</option>
          <option value="Curioso">Curioso</option>
          <option value="Determinado">Determinado</option>
          <option value="Sereno">Sereno</option>
          <option value="Esperanza">Esperanza</option>
          <option value="Frustrado">Frustrado</option>
          <option value="Gratitud">Gratitud</option>
        </select>
        <textarea
          placeholder="Verso de apertura (opcional)"
          value={verse}
          onChange={e => setVerse(e.target.value)}
        />
        <textarea
          placeholder="Primera intención técnica"
          value={intention}
          onChange={e => setIntention(e.target.value)}
        />
        <button onClick={handleSubmit}>🌱 Iniciar proyecto</button>
      </div>
    </main>
  );
}