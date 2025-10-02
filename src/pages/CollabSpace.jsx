import React, { useState } from 'react';
import LiveChatSimulation from '../components/LiveChatSimulation';
import InlineRoleSelector from '../components/InlineRoleSelector';
import './CollabSpace.css';

export default function CollabSpace() {
  const [users, setUsers] = useState([
    { name: 'Obispo', role: 'Narrador', input: '', response: '', emotion: 'Inspirado' },
    { name: 'Aliado', role: 'Colaborador', input: '', response: '', emotion: 'Curioso' }
  ]);

  const generateResponse = (role, input) => {
    if (role === 'Mentor') return 'Codexa explica: Este fragmento puede mejorarse con una función.';
    if (role === 'Colaborador') return 'Codexa sugiere: ¿Y si usamos un hook personalizado?';
    if (role === 'Narrador') return 'Codexa narra: En este momento, el código se prepara para una transformación.';
    return 'Codexa responde: ¿Quieres que lo revisemos juntos?';
  };

  const generateNarrative = () => {
    return users
      .filter(user => user.input)
      .map(user => `${user.name} (${user.role}) escribió un fragmento con emoción ${user.emotion}.`)
      .join('\n');
  };

  const copyToClipboard = () => {
    const text = generateNarrative();
    navigator.clipboard.writeText(text);
    alert('Narrativa copiada al portapapeles 📋');
  };

  const addUser = () => {
    const newUser = {
      name: `Usuario${users.length + 1}`,
      role: 'Colaborador',
      input: '',
      response: '',
      emotion: 'Sereno'
    };
    setUsers([...users, newUser]);
  };

  return (
    <main className="collab-space">
      <h2>🤝 Espacio Colaborativo</h2>

      <div className="presence-bar">
        <h4>👥 Presencia compartida:</h4>
        <ul>
          {users.map((user, i) => (
            <li key={i}>
              <strong>{user.name}</strong> · {user.role} · Emoción: {user.emotion}
            </li>
          ))}
        </ul>
      </div>

      {users.map((user, i) => (
        <div key={i} className="user-box">
          <h3>{user.name} · 
            <InlineRoleSelector
              selectedRole={user.role}
              onChange={(newRole) => {
                const updated = [...users];
                updated[i] = { ...user, role: newRole };
                setUsers(updated);
              }}
            />
          </h3>

          <textarea
            value={user.input}
            onChange={(e) => {
              const input = e.target.value;
              const response = generateResponse(user.role, input);
              const updated = [...users];
              updated[i] = { ...user, input, response };
              setUsers(updated);
            }}
            rows={5}
            cols={60}
            placeholder="Escribe tu código aquí..."
          />

          <p className="response">{user.response}</p>
        </div>
      ))}

      <button className="add-user" onClick={addUser}>
        ➕ Agregar colaborador
      </button>

      <button className="copy-button" onClick={copyToClipboard}>
        📋 Copiar narrativa al timeline
      </button>

      <LiveChatSimulation />
    </main>
  );
}