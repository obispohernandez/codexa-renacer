import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Legado.css';

export default function Legado() {
  const [summary, setSummary] = useState({
    intentions: 0,
    emotions: 0,
    structures: 0,
    fragments: 0,
    firstVerse: '',
    lastIntention: '',
    longestFragment: '',
    mostRepeatedAction: ''
  });

  useEffect(() => {
    Promise.all([
      fetch('/codexa-intentions.md').then(res => res.text()),
      fetch('/codexa-manifesto.md').then(res => res.text()),
      fetch('/codexa-timeline.md').then(res => res.text()),
      fetch('/codexa-showcase.md').then(res => res.text())
    ]).then(([i, m, t, s]) => {
      const intentions = i.split('## 🌱').filter(Boolean);
      const emotions = m.split('## ').filter(Boolean);
      const structures = t.split('## ').filter(Boolean);
      const fragments = s.split('## ').filter(Boolean);

      const firstVerse = emotions[0]?.split('\n').find(l => l.includes('🪶'))?.replace('🪶', '').trim();
      const lastIntention = intentions.at(-1)?.split('\n').find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();

      const longestFragment = fragments.reduce((longest, current) => {
        return current.length > longest.length ? current : longest;
      }, '');

      const actions = structures.map(b => b.split('\n').find(l => l.includes('Acción realizada'))).filter(Boolean);
      const actionCounts = {};
      actions.forEach(a => {
        const act = a.split(':')[1]?.trim();
        if (!act) return;
        actionCounts[act] = (actionCounts[act] || 0) + 1;
      });
      const mostRepeatedAction = Object.entries(actionCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

      setSummary({
        intentions: intentions.length,
        emotions: emotions.length,
        structures: structures.length,
        fragments: fragments.length,
        firstVerse,
        lastIntention,
        longestFragment,
        mostRepeatedAction
      });
    });
  }, []);

  return (
    <main className="legado">
      <CodexaLogo />
      <h2>📖 Legado narrativo de Codexa</h2>
      <p>Tu historia completa, preservada como manifiesto emocional y técnico:</p>

      <div className="legacy-stats">
        <p>🌱 Intenciones germinadas: {summary.intentions}</p>
        <p>🪶 Versos emocionales: {summary.emotions}</p>
        <p>📜 Acciones estructurales: {summary.structures}</p>
        <p>🧩 Fragmentos técnicos: {summary.fragments}</p>
      </div>

      <div className="legacy-highlights">
        <h4>🪶 Primer verso registrado</h4>
        <p>{summary.firstVerse}</p>
        <h4>🌱 Última intención sembrada</h4>
        <p>{summary.lastIntention}</p>
        <h4>🧩 Fragmento más largo</h4>
        <pre>{summary.longestFragment}</pre>
        <h4>📜 Acción más repetida</h4>
        <p>{summary.mostRepeatedAction}</p>
      </div>

      <div className="legacy-actions">
        <button>🌅 Cerrar ciclo narrativo</button>
        <button>🌱 Iniciar nuevo ciclo</button>
      </div>
    </main>
  );
}