// src/pages/Creator.jsx
import React, { useState } from 'react';

export default function Creator() {
  const [code, setCode] = useState(`console.log("Codexa está viva");`);

  return (
    <main style={{ padding: '2rem', color: 'white' }}>
      <h1>🛠️ Espacio de creación</h1>
      <p>Este es tu taller ritual. Aquí puedes sembrar fragmentos, versos o intenciones técnicas.</p>

      <section style={{ marginTop: '2rem' }}>
        <h2>🌱 Fragmento actual</h2>
        <pre style={{ background: '#111', padding: '1rem', borderRadius: '8px' }}>
          <code>{code}</code>
        </pre>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>✍️ Editar fragmento</h2>
        <textarea
          value={code}
          onChange={e => setCode(e.target.value)}
          style={{
            width: '100%',
            height: '120px',
            background: '#222',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '1rem'
          }}
        />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <button
          onClick={() => alert('🌸 Fragmento sembrado en Codexa')}
          style={{
            backgroundColor: '#00ffe0',
            color: '#000',
            fontWeight: 'bold',
            padding: '0.75rem 1.5rem',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          🌱 Sembrar fragmento
        </button>
      </section>
    </main>
  );
}