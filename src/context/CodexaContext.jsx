import React, { createContext, useState } from 'react';

export const CodexaContext = createContext();

export function CodexaProvider({ children }) {
  const [level, setLevel] = useState('Inicio');
  const [emotion, setEmotion] = useState('Neutral');
  const [history, setHistory] = useState([]);

  const updateEmotion = (newEmotion) => setEmotion(newEmotion);
  const addToHistory = (entry) => setHistory([...history, entry]);

  return (
    <CodexaContext.Provider value={{
      level,
      setLevel,
      emotion,
      updateEmotion,
      history,
      addToHistory
    }}>
      {children}
    </CodexaContext.Provider>
  );
}