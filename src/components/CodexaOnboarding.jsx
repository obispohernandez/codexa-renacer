import React from 'react';
import LevelSelector from './LevelSelector';
import EmotionDetector from './EmotionDetector';
import LanguagePicker from './LanguagePicker';
import './CodexaOnboarding.css';

export default function CodexaOnboarding({
  level, setLevel,
  emotion, setEmotion,
  language, setLanguage,
  codeLang, setCodeLang,
  onComplete
}) {
  return (
    <div className="codexa-onboarding">
      <h2>Bienvenido a Codexa</h2>
      <p>Antes de comenzar, cuéntame un poco sobre ti.</p>

      <LevelSelector selectedLevel={level} onSelect={setLevel} />
      <LanguagePicker
        selectedLang={language}
        selectedCode={codeLang}
        onLangChange={setLanguage}
        onCodeChange={setCodeLang}
      />
      <EmotionDetector emotion={emotion} onChange={setEmotion} />

      <button className="start-button" onClick={onComplete}>
        Comenzar experiencia
      </button>
    </div>
  );
}