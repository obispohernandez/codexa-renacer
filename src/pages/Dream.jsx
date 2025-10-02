import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Dream.css';

export default function Dream() {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch('/codexa-manifesto.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ✨').filter(Boolean);
        const last = blocks[blocks.length - 1];
        const emotion = last?.includes('Emoción') ? last.split('Emoción')[1].split('·')[0].trim() : 'Inspirado';

        const dreams = {
          Curioso: [
            { icon: '🧪', phrase: 'Explora una vista que aún no existe.', action: 'Crea `/sandbox` como espacio experimental.' },
            { icon: '🪶', phrase: 'Escribe una pregunta que aún no tiene respuesta.', action: 'Agrega una entrada en `/creator` que desafíe la lógica actual.' }
          ],
          Frustrado: [
            { icon: '🧹', phrase: 'Limpia una ruta olvidada.', action: 'Revisa `App.jsx` y elimina rutas obsoletas.' },
            { icon: '🔄', phrase: 'Reconecta una vista al contexto emocional.', action: 'Verifica que `CodexaContext` esté presente en todas las páginas.' }
          ],
          Inspirado: [
            { icon: '🪶', phrase: 'Escribe el primer verso del próximo capítulo.', action: 'Agrega un fragmento narrativo en `/showcase`.' },
            { icon: '📜', phrase: 'Redacta una nueva entrada para el manifiesto.', action: 'Agrega una frase simbólica en `/epilogue`.' }
          ],
          Sereno: [
            { icon: '📘', phrase: 'Documenta sin prisa.', action: 'Agrega una entrada clara y emocional al timeline.' },
            { icon: '🧩', phrase: 'Revisa accesibilidad y estilo.', action: 'Asegúrate de que todos los componentes tengan contraste y legibilidad.' }
          ],
          Determinado: [
            { icon: '🔗', phrase: 'Conecta vistas que aún no se hablan.', action: 'Verifica que `/creator`, `/collab` y `/timeline` estén sincronizados.' },
            { icon: '🚀', phrase: 'Prepara una demo emocional.', action: 'Diseña una sesión completa para mostrar Codexa en acción.' }
          ]
        };

        setSuggestions(dreams[emotion] || dreams['Inspirado']);
      });
  }, []);

  return (
    <main className="dream">
      <CodexaLogo />
      <h2>🌙 Codexa sueña contigo</h2>
      <p>Basado en tu historia emocional, esto es lo que podrías escribir mañana:</p>

      <div className="dream-grid">
        {suggestions.map((s, i) => (
          <div key={i} className="dream-card">
            <h3>{s.icon} {s.phrase}</h3>
            <p>{s.action}</p>
            <button>💾 Guardar como intención</button>
          </div>
        ))}
      </div>
    </main>
  );
}
<button onClick={() => {
  fetch('/submit-intention', {
    method: 'POST',
    body: JSON.stringify({
      date: new Date().toISOString().split('T')[0],
      role: role,
      emotion: emotion,
      level: level,
      phrase: s.phrase,
      action: s.action
    }),
    headers: { 'Content-Type': 'application/json' }
  });
  alert('✅ Intención registrada. Codexa la recordará cuando despiertes.');
}}>
  💾 Guardar como intención
</button>