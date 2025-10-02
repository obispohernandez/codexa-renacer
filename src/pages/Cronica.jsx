import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Cronica.css';

export default function Cronica() {
  const [chapters, setChapters] = useState({});

  useEffect(() => {
    Promise.all([
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text()),
      fetch('/codexa-showcase.md').then(res => res.text()),
      fetch('/codexa-intentions.md').then(res => res.text())
    ]).then(([manifesto, timeline, showcase, intentions]) => {
      const groupByYear = (text, marker) => {
        const blocks = text.split('## ').filter(Boolean);
        const grouped = {};
        blocks.forEach(b => {
          const dateLine = b.split('\n')[0];
          const year = dateLine?.match(/\d{4}/)?.[0];
          if (!year) return;
          if (!grouped[year]) grouped[year] = [];
          grouped[year].push(`## ${b.trim()}`);
        });
        return grouped;
      };

      const chapters = {};
      const m = groupByYear(manifesto, '🪶');
      const t = groupByYear(timeline, '📜');
      const s = groupByYear(showcase, '🧩');
      const i = groupByYear(intentions, '🌱');

      const allYears = new Set([...Object.keys(m), ...Object.keys(t), ...Object.keys(s), ...Object.keys(i)]);
      allYears.forEach(year => {
        chapters[year] = {
          emotion: m[year] || [],
          structure: t[year] || [],
          fragment: s[year] || [],
          intention: i[year] || []
        };
      });

      setChapters(chapters);
    });
  }, []);

  return (
    <main className="cronica">
      <CodexaLogo />
      <h2>📖 Crónica emocional de Codexa</h2>
      <p>Tu historia, año por año, contada como un libro vivo:</p>

      <div className="chapter-grid">
        {Object.entries(chapters).sort().map(([year, data], i) => (
          <details key={i} open>
            <summary>📅 Capítulo {year}</summary>
            <div className="chapter-block">
              <h4>🪶 Emoción vivida</h4>
              {data.emotion.map((e, j) => <pre key={j}>{e}</pre>)}
              <h4>📜 Acciones tomadas</h4>
              {data.structure.map((e, j) => <pre key={j}>{e}</pre>)}
              <h4>🧩 Fragmentos creados</h4>
              {data.fragment.map((e, j) => <pre key={j}>{e}</pre>)}
              <h4>🌱 Intenciones sembradas</h4>
              {data.intention.map((e, j) => <pre key={j}>{e}</pre>)}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}