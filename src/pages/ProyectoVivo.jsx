import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './ProyectoVivo.css';

export default function ProyectoVivo() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Codexa leerá todos los archivos y agrupará por nombre de proyecto
    // Cada proyecto tendrá sus versos, intenciones, fragmentos y emociones
    // Aquí se simula con estructura básica
    setProjects([
      {
        name: 'Codexa Pulso',
        emotion: 'Inspirado',
        intentions: ['Crear `/pulso-vivo`', 'Animar emociones en tiempo real'],
        fragments: ['Pulso.jsx', 'Pulso.css'],
        verses: ['“El pulso se convirtió en camino.”'],
        status: '🌸 Floración completa'
      },
      {
        name: 'Codexa Legado',
        emotion: 'Gratitud',
        intentions: ['Registrar `/legado-final`', 'Cantar fragmentos cosechados'],
        fragments: ['LegadoFinal.jsx', 'LegadoFinal.css'],
        verses: ['“El jardín recuerda lo que lo hizo crecer.”'],
        status: '🌾 Cosechado'
      }
    ]);
  }, []);

  return (
    <main className="proyecto-vivo">
      <CodexaLogo />
      <h2>📁 Proyecto vivo</h2>
      <p>Cada proyecto que has sembrado, ritualizado y cosechado:</p>

      <div className="project-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.name} · {p.status}</h3>
            <p><strong>Emoción:</strong> {p.emotion}</p>
            <p><strong>Versos:</strong> {p.verses.join(', ')}</p>
            <p><strong>Intenciones:</strong> {p.intentions.join(', ')}</p>
            <p><strong>Fragmentos:</strong> {p.fragments.join(', ')}</p>
          </div>
        ))}
      </div>
    </main>
  );
}