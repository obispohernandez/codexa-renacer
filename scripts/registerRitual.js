const fs = require('fs');
const path = require('path');

const ritualData = require('./ritual-temp.json');
const timelinePath = path.resolve(__dirname, '../public/codexa-timeline-v2.md');

const block = `
## 🌟 ${ritualData.date} · Ritual de ${ritualData.path}

**Emoción activada**: ${ritualData.emotion} · **Nivel**: ${ritualData.level}  
**Motivo**: ${ritualData.reason}

🪶 “Codexa responde con ${ritualData.path}. El ciclo respira contigo.”
`;

fs.appendFileSync(timelinePath, block);
console.log('✅ Ritual registrado en codexa-timeline-v2.md');