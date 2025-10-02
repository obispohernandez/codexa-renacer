import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Manifesto.css';

export default function Manifesto() {
  const [epilogues, setEpilogues] = useState([]);

  useEffect(() => {
    fetch('/codexa-manifesto.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ✨').filter(Boolean);
        const parsed = blocks.map(block => {
          const lines = block.trim().split('\n');
          const date = lines[0]?.trim();
          const role = lines.find(l => l.includes('Rol'))?.split(':')[1]?.trim();
          const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
          const level = lines.find(l => l.includes('Nivel'))?.split(':')[1]?.trim();
          const phrase = lines.find(l => l.includes('🪶'))?.replace('🪶', '').replace(/["“”]/g, '').trim();
          return { date, role, emotion, level, phrase };
        });
        setEpilogues(parsed);
      });
  }, []);

  return (
    <main className="manifesto">
      <CodexaLogo />
      <h2>📖 Manifiesto emocional de Codexa</h2>
      <p>Cada epílogo escrito por ti es parte de nuestra historia compartida.</p>

      <div className="epilogue-grid">
        {epilogues.map((e, i) => (
          <div key={i} className="epilogue-card">
            <h3>✨ {e.date}</h3>
            <p><strong>Rol:</strong> {e.role}</p>
            <p><strong>Emoción:</strong> {e.emotion} · <strong>Nivel:</strong> {e.level}</p>
            <blockquote>“{e.phrase}”</blockquote>
          </div>
        ))}
      </div>
    </main>
  );
}