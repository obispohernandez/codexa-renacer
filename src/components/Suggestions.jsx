import React, { useContext } from 'react';
import { CodexaContext } from '../context/CodexaContext';
import './Suggestions.css';

const suggestionMap = {
  Curioso: [
    { icon: '🧪', title: 'Explorar nueva vista', description: 'Diseña una nueva página experimental como `/sandbox`.' },
    { icon: '🎨', title: 'Probar animación emocional', description: 'Crea una animación para el avatar según el estado.' }
  ],
  Frustrado: [
    { icon: '🧹', title: 'Limpiar rutas', description: 'Revisa `App.jsx` y elimina rutas obsoletas.' },
    { icon: '🔄', title: 'Restaurar contexto', description: 'Verifica que `CodexaContext` esté conectado en todas las vistas.' }
  ],
  Inspirado: [
    { icon: '🪶', title: 'Escribir manifiesto', description: 'Redacta una nueva sección en `codexa-manifesto.md`.' },
    { icon: '📦', title: 'Crear fragmento narrativo', description: 'Agrega una entrada a la galería `/showcase`.' }
  ],
  Sereno: [
    { icon: '📘', title: 'Documentar avances', description: 'Agrega una entrada clara y emocional al timeline.' },
    { icon: '🧩', title: 'Revisar accesibilidad', description: 'Asegúrate de que todos los componentes tengan contraste y legibilidad.' }
  ],
  Determinado: [
    { icon: '🔗', title: 'Conectar vistas', description: 'Verifica que `/creator`, `/collab` y `/timeline` estén sincronizados.' },
    { icon: '🚀', title: 'Preparar demo', description: 'Diseña una sesión completa para mostrar Codexa en acción.' }
  ]
};

export default function Suggestions() {
  const { emotion } = useContext(CodexaContext);
  const suggestions = suggestionMap[emotion] || [];

  return (
    <div className="suggestions">
      <h3>🔮 Sugerencias para tu estado: {emotion}</h3>
      <div className="suggestion-grid">
        {suggestions.map((s, i) => (
          <div key={i} className="suggestion-card">
            <h4>{s.icon} {s.title}</h4>
            <p>{s.description}</p>
            <button>✨ Activar</button>
          </div>
        ))}
      </div>
    </div>
  );
}