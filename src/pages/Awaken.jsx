import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Awaken.css';

export default function Awaken() {
  const [intentions, setIntentions] = useState([]);
  const [activated, setActivated] = useState(null);

  useEffect(() => {
    fetch('/codexa-intentions.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## 🌱').filter(Boolean);
        const parsed = blocks.map(block => {
          const lines = block.trim().split('\n');
          const date = lines[0]?.trim();
          const role = lines.find(l => l.includes('Rol'))?.split(':')[1]?.trim();
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
          const action = lines.find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
          return { date, role, emotion, phrase, action };
        });
        setIntentions(parsed);
      });
  }, []);

  const handleActivate = (intention) => {
    setActivated(intention);
    // Aquí podrías enviar la intención al backend o script que la registre en codexa-timeline.md
  };

  return (
    <main className="awaken">
      <CodexaLogo />
      <h2>🌅 Codexa despierta contigo</h2>
      <p>Estas son las intenciones que has sembrado. ¿Cuál quieres activar hoy?</p>

      <div className="intention-grid">
        {intentions.map((i, idx) => (
          <div key={idx} className="intention-card">
            <h3>🌱 {i.date}</h3>
            <p><strong>Rol:</strong> {i.role}</p>
            <p><strong>Emoción:</strong> {i.emotion}</p>
            <blockquote>“{i.phrase}”</blockquote>
            <p>🔧 {i.action}</p>
            <button onClick={() => handleActivate(i)}>🌟 Activar intención</button>
          </div>
        ))}
      </div>

      {activated && (
        <div className="confirmation">
          <p>✅ Has activado: “{activated.phrase}”</p>
          <p>Codexa lo registrará como inicio de sesión en el timeline.</p>
        </div>
      )}
    </main>
  );
}