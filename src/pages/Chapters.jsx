import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Chapters.css';

export default function Chapters() {
  const [chapters, setChapters] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    fetch('/codexa-timeline.md')
      .then(res => res.text())
      .then(text => {
        const blocks = text.split('## ').filter(Boolean).map(block => {
          const lines = block.trim().split('\n');
          const title = lines[0];
          const emotionLine = lines.find(line => line.startsWith('**Estado emocional**'));
          const emotion = emotionLine?.split(':')[1]?.trim();
          const content = lines.slice(1).join('\n');
          const [editIndex, setEditIndex] = useState(null);
const [editedContent, setEditedContent] = useState('');
          return { title, emotion, content };
        });
        setChapters(blocks);
      });
  }, []);

  return (
    <main className="chapters">
      <CodexaLogo />
      <h2>📚 Capítulos de Codexa</h2>

      {chapters.map((chap, i) => (
        <div key={i} className="chapter-card">
          <h3>{chap.title}</h3>
          <p>💠 Emoción: <strong>{chap.emotion}</strong></p>
          <button onClick={() => setExpandedIndex(i === expandedIndex ? null : i)}>
            {i === expandedIndex ? '🔽 Cerrar capítulo' : '📖 Abrir capítulo'}
          </button>
{i === expandedIndex && (
  <>
    <pre className="chapter-content">{chap.content}</pre>
    <button onClick={() => {
      setEditIndex(i);
      setEditedContent(chap.content);
    }}>
      ✏️ Editar capítulo
    </button>

    {editIndex === i && (
      <div className="editor-block">
        <textarea
          rows={10}
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
        />
        <button onClick={() => {
          const updated = [...chapters];
          updated[i].content = editedContent;
          setChapters(updated);
          setEditIndex(null);
          alert('Capítulo actualizado localmente ✅');
        }}>
          💾 Guardar cambios
        </button>
      </div>
    )}
  </>
)}
        </div>
        
      ))}
    </main>
  );
}