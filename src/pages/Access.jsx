import React, { useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Access.css';

const roles = [
  { name: 'Narrador', description: 'Documenta la historia técnica y emocional del proyecto.', permissions: ['Editar manifiesto', 'Agregar entradas al timeline'] },
  { name: 'Colaborador', description: 'Escribe código y participa en sesiones creativas.', permissions: ['Escribir código', 'Comentar sesiones'] },
  { name: 'Mentor', description: 'Guía a otros usuarios con sugerencias técnicas y emocionales.', permissions: ['Sugerir cambios', 'Guiar sesiones'] },
  { name: 'Observador', description: 'Presencia silenciosa. Solo lectura.', permissions: ['Ver timeline', 'Leer manifiesto'] },
  { name: 'Editor', description: 'Acceso total. Puede modificar cualquier vista.', permissions: ['Editar todo', 'Gestionar roles'] }
];

export default function Access() {
  const [selectedRole, setSelectedRole] = useState('Narrador');

  const current = roles.find(r => r.name === selectedRole);

  return (
    <main className="access">
      <CodexaLogo />
      <h2>🛡️ Gestión de roles y presencia</h2>

      <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
        {roles.map((role, i) => (
          <option key={i} value={role.name}>{role.name}</option>
        ))}
      </select>

      <div className="role-details">
        <h3>{current.name}</h3>
        <p>{current.description}</p>
        <h4>Permisos:</h4>
        <ul>
          {current.permissions.map((perm, i) => (
            <li key={i}>✅ {perm}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}