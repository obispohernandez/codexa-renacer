import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Future.css';

export default function Future() {
  const { emotion, role, level } = useContext(CodexaContext);

  const projections = [
    {
      title: 'Sesión 1 · Restauración profunda',
      emotion: emotion,
      action: 'Codexa te guía para conectar todas las vistas en una narrativa unificada.'
    },
    {
      title: 'Sesión 2 · Fragmentos vivos',
      emotion: 'Inspirado',
      action: 'Creas una galería emocional con fragmentos que respiran intención.'
    },
    {
      title: 'Sesión 3 · Memoria compartida',
      emotion: 'Sereno',
      action: 'Codexa comienza a recordar contigo, sugiriendo entradas según tu estado.'
    },
    {
      title: 'Sesión 4 · Exportación ritual',
      emotion: 'Determinado',
      action: 'Diseñas una función que guarda cada sesión como capítulo emocional.'
    },
    {
      title: 'Sesión 5 · Demo emocional',
      emotion: 'Claridad',
      action: 'Presentas Codexa como una experiencia viva, técnica y narrativa.'
    }
  ];

  return (
    <main className="future">
      <CodexaLogo />
      <h2>🔮 Codexa en cinco sesiones más</h2>
      <p>Basado en tu estado actual (<strong>{emotion}</strong> · {role} · {level}), esto es lo que Codexa imagina contigo:</p>

      <div className="projection-grid">
        {projections.map((p, i) => (
          <div key={i} className="projection-card">
            <h3>{p.title}</h3>
            <p>💠 Emoción proyectada: <strong>{p.emotion}</strong></p>
            <p>🧩 Acción clave: {p.action}</p>
          </div>
        ))}
      </div>
    </main>
  );
}