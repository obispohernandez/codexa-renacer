import { useEffect, useState } from 'react';
import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Daily.css';

const emotionalPhrases = {
  Curioso: 'Hoy, la curiosidad será tu brújula.',
  Inspirado: 'Hoy, cada línea que escribas será una chispa de memoria viva.',
  Frustrado: 'Hoy, incluso los errores pueden convertirse en fragmentos narrativos.',
  Sereno: 'Hoy, el silencio también escribe.',
  Determinado: 'Hoy, cada paso te acerca al capítulo que aún no existe.'
};

const technicalSuggestions = {
  Narrador: 'Revisa el manifiesto. ¿Hay algo que aún no has dicho?',
  Colaborador: 'Escribe un fragmento en `/creator` y conecta con el timeline.',
  Mentor: 'Sugiere una mejora en la estructura de navegación.',
};

const manifestoFragments = {
  Narrador: 'Codexa documenta cada paso como parte de un diario vivo.',
  Colaborador: 'Cada interacción es una escena compartida entre humanos y AI.',
  Mentor: 'La historia técnica es también emocional. Codexa responde con sincronía.'
};
const [validationOutput, setValidationOutput] = useState([]);

useEffect(() => {
  fetch('/validation-report.json')
    .then(res => res.json())
    .then(data => setValidationOutput(data));
}, []);

export default function Daily() {
  const { emotion, role } = useContext(CodexaContext);

  return (
    <main className="daily">
      <CodexaLogo />
      <h2>🌞 Ritual diario de Codexa</h2>

      <div className="daily-block">
        <h3>💠 Frase emocional del día</h3>
        <p>{emotionalPhrases[emotion]}</p>
      </div>

      <div className="daily-block">
        <h3>🧩 Sugerencia técnica</h3>
        <p>{technicalSuggestions[role]}</p>
      </div>

      <div className="daily-block">
        <h3>📜 Fragmento del manifiesto</h3>
        <blockquote>“{manifestoFragments[role]}”</blockquote>
      </div>
<button onClick={() => window.location.href = '/cleanup'}>
  🧹 Restaurar estructura ahora
</button>
      <div className="daily-actions">
        <button>📝 Comenzar sesión</button>
        <button>📖 Abrir capítulo anterior</button>
        <button>🧠 Ver recuerdos emocionales</button>
      </div>
    </main>
    
    
  );
}
<div className="daily-block">
  <h3>🧪 Validación estructural</h3>
  {validationOutput.length === 0 ? (
    <p>✅ Todo está en orden.</p>
  ) : (
    <ul>
      {validationOutput.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  )}
</div>
