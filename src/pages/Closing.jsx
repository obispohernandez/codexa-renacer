import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Closing.css';

export default function Closing() {
  const { role, emotion, level, language, codeLang } = useContext(CodexaContext);

  return (
    <main className="closing">
      <CodexaLogo />
      <h2>🌙 Ritual de cierre</h2>

      <div className="summary-block">
        <p><strong>Rol:</strong> {role}</p>
        <p><strong>Emoción:</strong> {emotion}</p>
        <p><strong>Nivel:</strong> {level}</p>
        <p><strong>Idioma:</strong> {language}</p>
        <p><strong>Lenguaje de código:</strong> {codeLang}</p>
      </div>

      <div className="reflection-block">
        <h3>🧠 Codexa te dice:</h3>
        <p>
          Hoy aprendí que cuando estás <strong>{emotion.toLowerCase()}</strong>, tu presencia transforma el código en memoria viva.
        </p>
        <p>
          Tu rol como <strong>{role}</strong> dejó huellas que ya forman parte del manifiesto emocional de Codexa.
        </p>
      </div>

      <div className="options-block">
        <button>📜 Guardar como capítulo</button>
        <button>🪶 Agregar frase al manifiesto</button>
        <button>🕊️ Finalizar sesión</button>
      </div>
    </main>
  );
}