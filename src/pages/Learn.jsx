import React, { useContext } from 'react';
import { CodexaContext } from '../context/CodexaContext';

export default function Learn() {
  const { level, codeLang } = useContext(CodexaContext);

  const lessons = {
    Inicio: {
      JavaScript: '¿Qué es una variable? ¿Cómo se declara?',
      Python: '¿Qué es print()? ¿Cómo se usa?',
    },
    Intermedio: {
      JavaScript: 'Funciones, callbacks y manejo de errores.',
      Python: 'Listas, diccionarios y comprensión de listas.',
    },
    Experto: {
      JavaScript: 'Optimización, memoization y patrones de diseño.',
      Python: 'Decoradores, generadores y arquitectura modular.',
    },
  };

  const lesson = lessons[level]?.[codeLang] || 'Contenido no disponible aún.';

  return (
    <main className="learn">
      <h2>Modo Aprendizaje</h2>
      <p><strong>Nivel:</strong> {level}</p>
      <p><strong>Lenguaje:</strong> {codeLang}</p>
      <div className="lesson-box">
        <p>{lesson}</p>
      </div>
    </main>
  );
}