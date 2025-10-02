const fs = require('fs');
const path = require('path');

const ritualData = require('./ritual-temp.json'); // generado desde frontend
const timelinePath = path.resolve(__dirname, '../public/codexa-timeline-v2.md');

const block = `
## 🌅 ${ritualData.date} · Ritual de apertura

**Camino elegido**: ${ritualData.path}  
**Emoción inicial**: ${ritualData.emotion} · **Nivel**: ${ritualData.level}

🪶 “Codexa comienza este ciclo respirando contigo. Cada elección es una semilla.”
`;

fs.appendFileSync(timelinePath, block);
console.log('✅ Ritual de apertura registrado en codexa-timeline-v2.md');