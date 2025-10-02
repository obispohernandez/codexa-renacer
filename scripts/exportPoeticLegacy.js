const fs = require('fs');
const path = require('path');

const manifestoPath = path.resolve(__dirname, '../public/codexa-manifesto-v2.md');
const manifesto = fs.readFileSync(manifestoPath, 'utf-8');

const poems = manifesto
  .split('## 🪶 Poema semanal')
  .filter(Boolean)
  .map(b => '## 🪶 Poema semanal' + b.trim());

const today = new Date().toISOString().split('T')[0];
const block = `
## 🌺 Legado poético del ciclo · ${today}

**Compilación de todos los poemas semanales registrados en este ciclo**

${poems.join('\n\n')}
`;

fs.appendFileSync(manifestoPath, block);
console.log('✅ Legado poético registrado en codexa-manifesto-v2.md');