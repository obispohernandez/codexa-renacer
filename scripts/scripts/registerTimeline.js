const fs = require('fs');
const path = require('path');

const timelineData = require('./intention-temp.json');
const timelinePath = path.resolve(__dirname, '../public/codexa-timeline.md');

const block = `
## 📜 ${timelineData.date} · Activación de intención

**Estado emocional**: ${timelineData.emotion}  
**Codexa responde**: “${timelineData.phrase}”

🔧 Acción realizada: ${timelineData.action}
`;

fs.appendFileSync(timelinePath, block);
console.log('✅ Intención registrada en codexa-timeline.md');