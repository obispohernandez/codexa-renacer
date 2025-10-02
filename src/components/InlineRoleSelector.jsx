import React from 'react';

export default function InlineRoleSelector({ selectedRole, onChange }) {
  const roles = ['Mentor', 'Colaborador', 'Narrador'];

  return (
    <select value={selectedRole} onChange={(e) => onChange(e.target.value)}>
      {roles.map((role) => (
        <option key={role} value={role}>{role}</option>
      ))}
    </select>
  );
}