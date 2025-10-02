const fs = require('fs');
const { execSync } = require('child_process');

function runValidator(script) {
  try {
    const output = execSync(`node ${script}`, { encoding: 'utf-8' });
    return output.split('\n').filter(line => line.startsWith('❌') || line.startsWith('⚠️'));
  } catch (err) {
    return [`❌ Error al ejecutar ${script}`];
  }
}

const importIssues = runValidator('./scripts/validateImports.js');
const structureIssues = runValidator('./scripts/validateStructure.js');

const report = [...importIssues, ...structureIssues];

fs.writeFileSync('./public/validation-report.json', JSON.stringify(report, null, 2));
console.log('✅ Reporte de validación guardado en public/validation-report.json');