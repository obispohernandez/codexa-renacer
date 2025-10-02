import React, { useContext } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import { CodexaContext } from '../context/CodexaContext';
import SessionExporter from '../components/SessionExporter';
import './Session.css';

export default function Session({ creatorCode, users, fragments }) {
  const {
    role, emotion, level, language, codeLang
  } = useContext(CodexaContext);

  const date = new Date().toISOString().split('T')[0];

  return (
    <main className="session">
      <CodexaLogo />
      <h2>📖 Sesión completa · {date}</h2>

      <div className="session-summary">
        <p><strong>Rol:</strong> {role}</p>
        <p><strong>Emoción:</strong> {emotion}</p>
        <p><strong>Nivel:</strong> {level}</p>
        <p><strong>Idioma:</strong> {language}</p>
        <p><strong>Lenguaje de código:</strong> {codeLang}</p>
      </div>

      <div className="session-block">
        <h3>🧠 Fragmento desde Creator</h3>
        <pre>{creatorCode}</pre>
      </div>

      <div className="session-block">
        <h3>🤝 Participación en Collab</h3>
        {users?.map((user, i) => (
          user.input && (
            <div key={i} className="collab-entry">
              <p><strong>{user.name}</strong> ({user.role}) escribió:</p>
              <pre>{user.input}</pre>
              <p>Codexa respondió:</p>
              <pre>{user.response}</pre>
            </div>
          )
        ))}
      </div>

      <div className="session-block">
        <h3>🖼️ Fragmentos curados</h3>
        {fragments?.map((frag, i) => (
          <div key={i} className="fragment-entry">
            <p><strong>{frag.author}</strong> ({frag.role}) · {frag.type} · {frag.date}</p>
            <pre>{frag.content}</pre>
          </div>
        ))}
      </div>

      <SessionExporter
        creatorCode={creatorCode}
        users={users}
        fragments={fragments}
        emotion={emotion}
        level={level}
      />
    </main>
  );
}