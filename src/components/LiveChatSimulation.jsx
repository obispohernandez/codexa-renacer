import React from 'react';
import './LiveChatSimulation.css';

export default function LiveChatSimulation() {
  const messages = [
    { user: 'Obispo', role: 'Narrador', text: 'Codexa despierta. El código comienza a respirar.' },
    { user: 'Aliado', role: 'Colaborador', text: '¿Y si usamos un hook para separar la lógica?' },
    { user: 'Codexa', role: 'Mentor', text: 'Buena idea. Podemos encapsularlo en `usePresence()`.' }
  ];

  const users = [
    { name: 'Obispo', role: 'Narrador', input: true, emotion: 'Inspirado' },
    { name: 'Aliado', role: 'Colaborador', input: true, emotion: 'Curioso' },
    { name: 'Codexa', role: 'Mentor', input: false, emotion: 'Sereno' }
  ];

  return (
    <div className="live-chat">
      <h3>💬 Simulación de Chat en Vivo</h3>
      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-message ${msg.role.toLowerCase()}`}>
            <strong>{msg.user} ({msg.role}):</strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="timeline-preview">
        <h4>📜 Vista previa narrativa de la sesión:</h4>
        {users.map((user, i) =>
          user.input && (
            <p key={i}>
              {user.name} ({user.role}) escribió un fragmento con emoción <strong>{user.emotion}</strong>.
            </p>
          )
        )}
      </div>
    </div>
  );
}