import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Remember.css';

export default function Remember() {
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text())
    ]).then(([manifesto, timeline]) => {
      const epilogues = manifesto.split('## ✨').filter(Boolean).map(block => {
        const lines = block.trim().split('\n');
        const date = lines[0]?.trim();
        const emotion = lines.find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const phrase = lines.find(l => l.includes('🪶'))?.replace('🪶', '').replace(/["“”]/g, '').trim();
        return { date, emotion, phrase };
      });

      const timelineBlocks = timeline.split('## ').filter(Boolean);

      const linked = epilogues.map(epi => {
        const related = timelineBlocks.filter(block =>
          block.includes(epi.date) || block.includes(epi.emotion)
        ).map(b => b.trim().split('\n').slice(1).join('\n'));
        return { ...epi, related };
      });

      setConnections(linked);
    });
  }, []);

  return (
    <main className="remember">
      <CodexaLogo />
      <h2>🧠 Codexa recuerda contigo</h2>
      <p>Cada epílogo está conectado a fragmentos técnicos y emociones vividas.</p>

      <div className="memory-grid">
        {connections.map((c, i) => (
          <div key={i} className="memory-card">
            <h3>✨ {c.date}</h3>
            <blockquote>“{c.phrase}”</blockquote>
            <p>💠 Emoción: {c.emotion}</p>
            <div className="related-blocks">
              {c.related.map((r, j) => (
                <pre key={j}>{r}</pre>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}