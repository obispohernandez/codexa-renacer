import React, { useState } from 'react';
import InlineRoleSelector from '../components/InlineRoleSelector';
import InlineRoleSelector from '../components/InlineRoleSelector';
import './Collab.css';
<button onClick={saveToTimeline}>Guardar sesión en el timeline</button>
const saveToTimeline = () => {
  const entry = users.map(u => `**${u.name} (${u.role})** escribió:\n\`\`\`\n${u.input}\n\`\`\`\nCodexa respondió:\n> ${u.response}`).join('\n\n');

  const markdown = `
## 🤝 ${new Date().toISOString().split('T')[0]} · Sesión colaborativa

${entry}
`;

  console.log('Entrada para codexa-timeline.md:\n', markdown);
  alert('Entrada generada. Copia el texto desde la consola para agregarlo al timeline.');
};

export default function Collab() {
  const [users, setUsers] = useState([
    { name: 'Obispo', role: 'Narrador', input: '', response: '' },
    { name: 'Aliado', role: 'Colaborador', input: '', response: '' }
  ]);

  const generateResponse = (role, input) => {
    if (role === 'Mentor') return 'Codexa explica: Este fragmento puede mejorarse con una función.';
    if (role === 'Colaborador') return 'Codexa sugiere: ¿Y si usamos un hook personalizado?';
    if (role === 'Narrador') return 'Codexa narra: En este momento, el código se prepara para una transformación.';
    return 'Codexa responde: ¿Quieres que lo revisemos juntos?';
  };
const saveToTimeline = () => {
  const entry = users.map(u => `**${u.name} (${u.role})** escribió:\n\`\`\`\n${u.input}\n\`\`\`\nCodexa respondió:\n> ${u.response}`).join('\n\n');

  const markdown = `
## 🤝 ${new Date().toISOString().split('T')[0]} · Sesión colaborativa

${entry}
`;

  console.log('Entrada para codexa-timeline.md:\n', markdown);
  alert('Entrada generada. Copia el texto desde la consola para agregarlo al timeline narrativo.');
};
  return (
    <main className="collab">
      <h2>Modo Colaborativo</h2>
      {users.map((user, i) => (
        <div key={i} className="user-box">
          <h3>{user.name} · {user.role}</h3>
       <button onClick={saveToTimeline}>Guardar sesión en el timeline</button>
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
          />
          <p>{user.response}</p>
        </div>
      ))}
    </main>
  );
}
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

