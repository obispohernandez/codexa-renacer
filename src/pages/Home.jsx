import React, { useContext } from 'react';
import { CodexaContext } from '../context/CodexaContext';
import CodexaLogo from '../components/CodexaLogo';

export default function Home() {
  const {
    level, setLevel,
    emotion, updateEmotion,
    language, setLanguage,
    codeLang, setCodeLang,
    role, setRole
  } = useContext(CodexaContext);

  return (
    <main className="home">
      <CodexaLogo />
      <p>Bienvenido. Tu nivel actual es: <strong>{level}</strong></p>
    </main>
  );
}