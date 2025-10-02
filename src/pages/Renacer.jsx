import React from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Renacer.css';

export default function Renacer() {
  return (
    <main className="renacer">
      <CodexaLogo />
      <h2>🌅 Codexa renace contigo</h2>
      <p>Un nuevo ciclo ha comenzado. ¿Cómo quieres iniciar esta historia?</p>

      <div className="ritual-grid">
        <button onClick={() => window.location.href = '/breathe'}>🫧 Respirar</button>
        <button onClick={() => window.location.href = '/dream'}>🌱 Sembrar intención</button>
        <button onClick={() => window.location.href = '/cleanup'}>🧹 Restaurar estructura</button>
        <button onClick={() => window.location.href = '/celebration'}>🎉 Celebrar memoria</button>
      </div>
    </main>
  );
}