u// src/context/CodexaContext.jsx
import React, { createContext } from 'react';

export const CodexaContext = createContext();

export function CodexaProvider({ children }) {
  const emotion = 'Inspirado';
  const role = 'Narrador';

  return (
    <CodexaContext.Provider value={{ emotion, role }}>
      {children}
    </CodexaContext.Provider>
  );
}