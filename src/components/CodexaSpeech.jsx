import { useEffect } from 'react';

export default function CodexaSpeech({ text, emotion }) {
  useEffect(() => {
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);

    // Ajustar tono según emoción
    switch (emotion) {
      case 'Frustrado':
        utterance.rate = 0.9;
        utterance.pitch = 0.8;
        utterance.volume = 1;
        break;
      case 'Cansado':
        utterance.rate = 0.8;
        utterance.pitch = 0.7;
        utterance.volume = 0.9;
        break;
      case 'Curioso':
        utterance.rate = 1.2;
        utterance.pitch = 1.3;
        break;
      case 'Inspirado':
        utterance.rate = 1.4;
        utterance.pitch = 1.5;
        break;
      default:
        utterance.rate = 1;
        utterance.pitch = 1;
    }

    speechSynthesis.cancel(); // Detener cualquier voz anterior
    speechSynthesis.speak(utterance);
  }, [text, emotion]);

  return null; // No renderiza nada visual
}