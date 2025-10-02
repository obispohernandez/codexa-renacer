import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Breathe.css';

const phrases = {
  Curioso: ['Inhala posibilidad', 'Exhala exploración'],
  Frustrado: ['Inhala calma', 'Exhala tensión'],
  Inspirado: ['Inhala visión', 'Exhala creación'],
  Sereno: ['Inhala silencio', 'Exhala presencia'],
  Determinado: ['Inhala propósito', 'Exhala acción']
};

export default function Breathe() {
  const { emotion } = useContext(CodexaContext);
  const [inhale, exhale] = phrases[emotion] || ['Inhala', 'Exhala'];

  return (
    <main className="breathe">
      <CodexaLogo />
      <h2>🫧 Ritual de respiración emocional</h2>
      <p>Codexa sincroniza contigo antes de comenzar.</p>

      <div className="breath-circle">
        <div className="circle" />
        <div className="phrase">{inhale}</div>
        <div className="phrase">{exhale}</div>
      </div>

      <button className="start-button">📝 Comenzar sesión con presencia</button>
    </main>
  );
}