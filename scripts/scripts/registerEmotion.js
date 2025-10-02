const fs = require('fs');
const path = require('path');

const emotionData = require('./intention-temp.json');
const manifestoPath = path.resolve(__dirname, '../public/codexa-manifesto.md');

const block = `
## 🪶 Entrada emocional · ${emotionData.date}

**Rol**: ${emotionData.role} · **Emoción**: ${emotionData.emotion} · **Nivel**: ${emotionData.level}

🪶 "${emotionData.phrase}"
`;

fs.appendFileSync(manifestoPath, block);
console.log('✅ Entrada emocional registrada en codexa-manifesto.md');