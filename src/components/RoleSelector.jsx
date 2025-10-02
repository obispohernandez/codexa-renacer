import React from 'react';
import './RoleSelector.css';

export default function RoleSelector({ selectedRole, onSelect }) {
  const roles = {
    Mentor: 'Explica con profundidad, guía paso a paso.',
    Colaborador: 'Trabaja contigo, sugiere y edita.',
    Narrador: 'Cuenta la historia del código como si fuera una aventura.'
  };

  return (
    <div className="role-selector">
      <h3>¿Cómo quieres que Codexa se comporte?</h3>
      <div className="role-options">
        {Object.entries(roles).map(([role, desc]) => (
          <button
            key={role}
            className={selectedRole === role ? 'active' : ''}
            onClick={() => onSelect(role)}
          >
            {role} — {desc}
          </button>
        ))}
      </div>
    </div>
  );
}