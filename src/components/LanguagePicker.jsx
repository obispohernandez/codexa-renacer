import React from 'react';
import './LanguagePicker.css';

export default function LanguagePicker({ selectedLang, selectedCode, onLangChange, onCodeChange }) {
  const humanLanguages = ['Español', 'English', 'Français', 'Deutsch'];
  const codeLanguages = ['JavaScript', 'Python', 'HTML/CSS', 'C++', 'Java'];

  return (
    <div className="language-picker">
      <h3>Idioma humano</h3>
      <select value={selectedLang} onChange={(e) => onLangChange(e.target.value)}>
        {humanLanguages.map((lang) => (
          <option key={lang} value={lang}>{lang}</option>
        ))}
      </select>

      <h3>Lenguaje de programación</h3>
      <select value={selectedCode} onChange={(e) => onCodeChange(e.target.value)}>
        {codeLanguages.map((code) => (
          <option key={code} value={code}>{code}</option>
        ))}
      </select>
    </div>
  );
}