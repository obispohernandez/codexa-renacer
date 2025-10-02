const fs = require('fs');
const path = require('path');

const intentionData = require('./intention-temp.json'); // generado desde frontend
const intentionsPath = path.resolve(__dirname, '../public/codexa-intentions.md');

const block = `
## 🌱 ${intentionData.date} · Intención proyectada

**Rol**: ${intentionData.role}  
**Emoción**: ${intentionData.emotion} · **Nivel**: ${intentionData.level}

🪶 Frase: "${intentionData.phrase}"  
🔧 Acción sugerida: ${intentionData.action}
`;

fs.appendFileSync(intentionsPath, block);
console.log('✅ Intención registrada en codexa-intentions.md');