import React, { useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Showcase.css';

export default function Showcase() {
  const [fragments, setFragments] = useState([
    {
      author: 'Obispo',
      role: 'Narrador',
      emotion: 'Curioso',
      type: 'Narrativa',
      date: '2025-09-17',
      content: 'Codexa despierta. El código comienza a respirar.'
    }
  ]);

  const [newFragment, setNewFragment] = useState({
    author: '',
    role: 'Colaborador',
    emotion: 'Inspirado',
    type: 'Código',
    content: ''
  });

  const handleAddFragment = () => {
    const date = new Date().toISOString().split('T')[0];
    setFragments([...fragments, { ...newFragment, date }]);
    setNewFragment({ author: '', role: 'Colaborador', emotion: 'Inspirado', type: 'Código', content: '' });
  };

  return (
    <main className="showcase">
      <CodexaLogo />
      <h2>🖼️ Galería de fragmentos colaborativos</h2>

      <div className="fragment-form">
        <input
          type="text"
          placeholder="Autor"
          value={newFragment.author}
          onChange={(e) => setNewFragment({ ...newFragment, author: e.target.value })}
        />
        <select value={newFragment.role} onChange={(e) => setNewFragment({ ...newFragment, role: e.target.value })}>
          <option>Narrador</option>
          <option>Colaborador</option>
          <option>Mentor</option>
        </select>
        <select value={newFragment.emotion} onChange={(e) => setNewFragment({ ...newFragment, emotion: e.target.value })}>
          <option>Curioso</option>
          <option>Inspirado</option>
          <option>Frustrado</option>
          <option>Sereno</option>
        </select>
        <select value={newFragment.type} onChange={(e) => setNewFragment({ ...newFragment, type: e.target.value })}>
          <option>Código</option>
          <option>Narrativa</option>
          <option>Respuesta</option>
        </select>
        <textarea
          rows={4}
          placeholder="Contenido del fragmento..."
          value={newFragment.content}
          onChange={(e) => setNewFragment({ ...newFragment, content: e.target.value })}
        />
        <button onClick={handleAddFragment}>➕ Agregar a la galería</button>
      </div>

      <div className="fragment-grid">
        {fragments.map((frag, i) => (
          <div key={i} className={`fragment-card ${frag.emotion.toLowerCase()}`}>
            <h4>{frag.type} · {frag.date}</h4>
            <p><strong>{frag.author}</strong> ({frag.role})</p>
            <p className="content">{frag.content}</p>
            <p className="emotion">💠 {frag.emotion}</p>
          </div>
        ))}
      </div>
    </main>
  );
}