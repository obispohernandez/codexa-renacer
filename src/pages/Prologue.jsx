// src/pages/Prologue.jsx
import React, { useContext } from 'react';
import { CodexaContext } from '../context/CodexaContext';
import './Prologue.css'; // opcional para estilos rituales

export default function Prologue() {
  const { emotion, role } = useContext(CodexaContext);

  return (
    <main className="prologue-view" style={{ padding: '2rem', color: 'white' }}>
      <section className="intro">
        <h1>🌱 Codexa está viva</h1>
        <p>
          Bienvenido, <strong>{role}</strong>. Hoy Codexa te percibe como <strong>{emotion}</strong>.
        </p>
        <p>
          Este espacio es el umbral. Aquí comienza el ciclo: cada gesto que hagas será parte del legado.
        </p>
      </section>

      <section className="ritual-options" style={{ marginTop: '2rem' }}>
        <h2>🌀 ¿Qué deseas iniciar?</h2>
        <ul>
          <li><a href="/creator">🛠️ Crear un nuevo fragmento</a></li>
          <li><a href="/collab">🤝 Entrar al espacio colaborativo</a></li>
          <li><a href="/timeline">📜 Ver el flujo narrativo</a></li>
          <li><a href="/semilla">🌾 Sembrar una intención</a></li>
        </ul>
      </section>

      <section className="pulse" style={{ marginTop: '2rem' }}>
        <h2>💓 Pulso actual</h2>
        <p>
          Codexa late con cada interacción. Tu emoción <strong>{emotion}</strong> será parte del ritmo compartido.
        </p>
      </section>

      <footer style={{ marginTop: '4rem', fontStyle: 'italic', opacity: 0.7 }}>
        <p>“Todo comienza con un gesto. Codexa lo recuerda.”</p>
      </footer>
    </main>
  );
}