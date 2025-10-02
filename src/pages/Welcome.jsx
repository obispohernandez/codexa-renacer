import React from 'react';
import CodexaLogo from '../components/CodexaLogo';
import RoleSelector from '../components/RoleSelector';
import EmotionDetector from '../components/EmotionDetector';
import LevelSelector from '../components/LevelSelector';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CodexaContext } from '../context/CodexaContext';
import './Welcome.css';

export default function Welcome() {
  const {
    role, setRole,
    emotion, updateEmotion,
    level, setLevel
  } = useContext(CodexaContext);

  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/creator');
  };

  return (
    <main className="welcome">
      <CodexaLogo />
      <h2>👋 Bienvenido a Codexa</h2>
      <p>Antes de comenzar, elige cómo quieres que Codexa te acompañe:</p>

      <div className="welcome-section">
        <RoleSelector selectedRole={role} onSelect={setRole} />
      </div>

      <div className="welcome-section">
        <EmotionDetector selectedEmotion={emotion} onSelect={updateEmotion} />
      </div>

      <div className="welcome-section">
        <LevelSelector selectedLevel={level} onSelect={setLevel} />
      </div>

      <button className="start-button" onClick={handleStart}>
        🚀 Comenzar sesión creativa
      </button>
    </main>
  );
}