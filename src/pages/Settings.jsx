import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Settings.css';

export default function Settings() {
  const {
    language, setLanguage,
    codeLang, setCodeLang,
    level, setLevel,
    role, setRole
  } = useContext(CodexaContext);

  return (
    <main className="settings">
      <CodexaLogo />
      <h2>⚙️ Configuración emocional y técnica</h2>

      <div className="setting-block">
        <label>🌐 Idioma preferido:</label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="Español">Español</option>
          <option value="English">English</option>
          <option value="Français">Français</option>
        </select>
      </div>

      <div className="setting-block">
        <label>💻 Lenguaje de programación:</label>
        <select value={codeLang} onChange={(e) => setCodeLang(e.target.value)}>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="TypeScript">TypeScript</option>
          <option value="Rust">Rust</option>
        </select>
      </div>

      <div className="setting-block">
        <label>📈 Nivel de profundidad:</label>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="Inicio">Inicio</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
      </div>

      <div className="setting-block">
        <label>🎭 Rol emocional:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Narrador">Narrador</option>
          <option value="Colaborador">Colaborador</option>
          <option value="Mentor">Mentor</option>
        </select>
      </div>

      <div className="preview-block">
        <h4>🧠 Vista previa:</h4>
        <p>
          Codexa responderá como <strong>{role}</strong>, en <strong>{language}</strong>, usando <strong>{codeLang}</strong>, con nivel <strong>{level}</strong>.
        </p>
      </div>
    </main>
  );
}