import React, { createContext, useState } from 'react';

export const CodexaContext = createContext();

export function CodexaProvider({ children }) {
  const [level, setLevel] = useState('Inicio');
  const [emotion, setEmotion] = useState('Curioso');
  const [language, setLanguage] = useState('Español');
  const [codeLang, setCodeLang] = useState('JavaScript');
  const [role, setRole] = useState('Mentor');

  const updateEmotion = (newEmotion) => setEmotion(newEmotion);

  return (
    <CodexaContext.Provider value={{
      level, setLevel,
      emotion, updateEmotion,
      language, setLanguage,
      codeLang, setCodeLang,
      role, setRole
    }}>
      {children}
    </CodexaContext.Provider>
  );
}