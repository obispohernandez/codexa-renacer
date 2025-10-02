import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Origen.css';

export default function Origen() {
  const [chains, setChains] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/codexa-showcase-v2.md').then(res => res.text()),
      fetch('/codexa-intentions-v2.md').then(res => res.text()),
      fetch('/codexa-manifesto-v2.md').then(res => res.text())
    ]).then(([showcase, intentions, manifesto]) => {
      const fragments = showcase.split('## ').filter(Boolean);
      const intentionsBlocks = intentions.split('## 🌱').filter(Boolean);
      const verses = manifesto
        .split('## 🪶 Poema semanal')
        .filter(Boolean)
        .flatMap(b => b.split('\n').filter(l => l.includes('·') && l.includes('“')))
        .map(l => {
          const [meta, phrase] = l.split('—');
          const [type, emotion] = meta.split('·').map(s => s.trim());
          return { phrase: phrase.replace(/“|”/g, '').trim(), emotion };
        });

      const chains = fragments.map(frag => {
        const fragmentText = frag.trim();
        const matchedIntention = intentionsBlocks.find(b =>
          b.includes(fragmentText)
        );
        const phrase = matchedIntention?.split('\n').find(l => l.includes('Frase'))?.split(':')[1]?.replace(/["“”]/g, '').trim();
        const action = matchedIntention?.split('\n').find(l => l.includes('Acción sugerida'))?.split(':')[1]?.trim();
        const emotion = matchedIntention?.split('\n').find(l => l.includes('Emoción'))?.split(':')[1]?.trim();
        const verse = verses.find(v => v.phrase === phrase);

        return {
          fragment: fragmentText.slice(0, 200) + '...',
          phrase: phrase || '—',
          action: action || '—',
          emotion: emotion || '—',
          origin: verse?.phrase || '—',
          originEmotion: verse?.emotion || '—'
        };
      });

      setChains(chains);
    });
  }, []);

  return (
    <main className="origen">
      <CodexaLogo />
      <h2>🌳 Origen narrativo de cada fragmento</h2>
      <p>Cada fragmento técnico con su verso, emoción y intención original:</p>

      <div className="chain-grid">
        {chains.map((c, i) => (
          <div key={i} className="chain-card">
            <h3>🧩 Fragmento</h3>
            <pre>{c.fragment}</pre>
            <p><strong>🌱 Intención:</strong> {c.action}</p>
            <p><strong>🪶 Verso original:</strong> “{c.origin}”</p>
            <p><strong>🌈 Emoción:</strong> {c.originEmotion}</p>
          </div>
        ))}
      </div>
    </main>
  );
}