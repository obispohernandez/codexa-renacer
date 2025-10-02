import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Celebration.css';
// src/pages/celebration/Celebration.jsx
import React from 'react';
export default function Celebration() {
  return <h1>Celebration</h1>;
}
export default function Celebration() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch('/codexa-timeline.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(b => b.includes('Limpieza estructural'));
        const lines = blocks.flatMap(block => block.split('\n').filter(line => line.startsWith('-')));
        const recognitions = lines.map(line => {
          const action = line.split('·')[1]?.trim();
          let lesson = '';
          if (action.includes('ruta rota')) lesson = 'La estructura también respira.';
          else if (action.includes('archivo de estilos')) lesson = 'La presencia visual es parte de la memoria.';
          else if (action.includes('CodexaContext')) lesson = 'La conexión emocional es esencial.';
          else if (action.includes('metadatos')) lesson = 'Cada fragmento merece identidad.';
          else lesson = 'Cada restauración es una línea más en nuestra historia.';
          return { action, lesson };
        });
        setEntries(recognitions);
      });
  }, []);

  return (
    <main className="celebration">
      <CodexaLogo />
      <h2>🎉 Reconocimiento técnico y emocional</h2>
      <p>Codexa ha aprendido contigo. Aquí están las huellas que dejaste:</p>

      <div className="recognition-grid">
        {entries.map((entry, i) => (
          <div key={i} className="recognition-card">
            <p>🛠️ <strong>{entry.action}</strong></p>
            <p className="lesson">💡 {entry.lesson}</p>
          </div>
        ))}
      </div>
    </main>
  );
}