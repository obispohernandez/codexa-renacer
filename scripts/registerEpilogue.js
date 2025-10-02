const fs = require('fs');
const path = require('path');

const manifestPath = path.resolve(__dirname, '../public/codexa-manifesto.md');
const epilogueData = require('./epilogue-temp.json'); // generado desde frontend

const block = `
## ✨ ${epilogueData.date} · Epílogo de sesión

**Rol**: ${epilogueData.role}  
**Emoción**: ${epilogueData.emotion} · **Nivel**: ${epilogueData.level}

🪶 "${epilogueData.phrase}"
`;

fs.appendFileSync(manifestPath, block);
console.log('✅ Epílogo registrado en codexa-manifesto.md');