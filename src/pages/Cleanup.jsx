import React, { useEffect, useState } from 'react';
import CodexaLogo from '../components/CodexaLogo';
import './Cleanup.css';

export default function Cleanup() {
  const [issues, setIssues] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch('/validation-report.json')
      .then(res => res.json())
      .then(data => setIssues(data));
  }, []);

  const handleResolve = (index) => {
    setResolved([...resolved, index]);
  };
<button onClick={() => window.location.href = '/celebration'}>
  🎉 Ver lo que Codexa ha aprendido
</button>
  return (
    <main className="cleanup">
      <CodexaLogo />
      <h2>🧹 Limpieza estructural guiada</h2>

      {issues.length === 0 ? (
        <p>✅ Todo está en orden. Codexa respira con claridad.</p>
      ) : (
        <div className="issue-grid">
          {issues.map((issue, i) => (
            <div key={i} className={`issue-card ${resolved.includes(i) ? 'resolved' : ''}`}>
              <p>{issue}</p>
              {!resolved.includes(i) && (
                <button onClick={() => handleResolve(i)}>🛠️ Marcar como resuelto</button>
              )}
              {resolved.includes(i) && (
                <p className="resolved-note">✅ Restaurado simbólicamente</p>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
<button onClick={() => {
  fetch('/register-cleanup') // simulación
  alert('✅ Restauraciones registradas en el timeline');
}}>
  📜 Registrar en codexa-timeline.md
</button>
