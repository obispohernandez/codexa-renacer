const fs = require('fs');
const path = require('path');

const reportPath = path.resolve(__dirname, '../public/validation-report.json');
const timelinePath = path.resolve(__dirname, '../public/codexa-timeline.md');

const date = new Date().toISOString().split('T')[0];
const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));

const entries = report.map((issue, i) => {
  let action = '';
  if (issue.includes('Ruta rota')) {
    action = 'restauró una ruta rota';
  } else if (issue.includes('Falta CSS')) {
    action = 'creó el archivo de estilos faltante';
  } else if (issue.includes('sin conexión a CodexaContext')) {
    action = 'reconectó la vista al contexto emocional';
  } else if (issue.includes('Fragmentos incompletos')) {
    action = 'completó los metadatos de los fragmentos';
  } else {
    action = 'resolvió una inconsistencia técnica';
  }

  return `- ${date} · Obispo ${action} → "${issue}"`;
});

const block = `
## 🧹 ${date} · Limpieza estructural

**Estado emocional**: Determinado  
**Codexa responde**: “Cada error resuelto es una línea más en nuestra historia compartida.”

${entries.join('\n')}
`;

fs.appendFileSync(timelinePath, block);
console.log('✅ Restauraciones registradas en codexa-timeline.md');