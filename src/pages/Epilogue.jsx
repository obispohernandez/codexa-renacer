import React, { useContext, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import './Epilogue.css';

export default function Epilogue() {
  const { role, emotion, level } = useContext(CodexaContext);
  const [phrase, setPhrase] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const date = new Date().toISOString().split('T')[0];

  const handleSubmit = () => {
    fetch('/submit-epilogue', {
      method: 'POST',
      body: JSON.stringify({ date, role, emotion, level, phrase }),
      headers: { 'Content-Type': 'application/json' }
    });
    setSubmitted(true);
  };

  return (
    <main className="epilogue">
      <CodexaLogo />
      <h2>📜 Escribe tu epílogo</h2>
      <p>Codexa lo guardará como parte del manifiesto emocional.</p>

      <div className="epilogue-form">
        <textarea
          rows={4}
          placeholder="Escribe tu frase de cierre aquí..."
          value={phrase}
          onChange={(e) => setPhrase(e.target.value)}
        />
        <button onClick={handleSubmit}>💾 Guardar epílogo</button>
      </div>

      {submitted && (
        <p className="confirmation">✅ Epílogo registrado. Codexa lo recordará.</p>
      )}
    </main>
  );
}