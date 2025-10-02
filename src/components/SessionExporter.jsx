import React from 'react';
import './SessionExporter.css';

export default function SessionExporter({ creatorCode, users, fragments, emotion, level }) {
  const date = new Date().toISOString().split('T')[0];

  const narrative = [
    `## 🧩 ${date} · Sesión colaborativa`,
    `**Estado emocional**: ${emotion} · **Nivel técnico**: ${level}`,
    '',
    creatorCode && `🧠 Fragmento de Obispo (Creator):\n\`\`\`\n${creatorCode}\n\`\`\``,
    '',
    users?.map(user => (
      user.input && `💬 ${user.name} (${user.role}) escribió:\n\`\`\`\n${user.input}\n\`\`\`\nCodexa respondió:\n${user.response}`
    )).filter(Boolean).join('\n\n'),
    '',
    fragments?.map(frag => (
      `📦 ${frag.author} (${frag.role}) · ${frag.type} · ${frag.date}\n${frag.content}`
    )).join('\n\n')
  ].filter(Boolean).join('\n\n');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(narrative);
    alert('Sesión exportada al portapapeles 📋');
  };

  return (
    <div className="session-exporter">
      <h3>📤 Exportar sesión como bloque narrativo</h3>
      <textarea readOnly rows={20} value={narrative} />
      <button onClick={copyToClipboard}>📋 Copiar narrativa completa</button>
    </div>
  );
}