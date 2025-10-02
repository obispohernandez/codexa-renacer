import React, { useEffect, useState } from 'react';

export default function WelcomeNarrative({ text }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text[i]);
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 50); // velocidad de escritura

    return () => clearInterval(interval);
  }, [text]);

  return (
    <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#00ffe0' }}>
      {displayed}
    </p>
  );
}