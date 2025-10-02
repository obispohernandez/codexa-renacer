const fs = require('fs');
const path = require('path');

const fragmentData = require('./intention-temp.json'); // generado desde frontend
const showcasePath = path.resolve(__dirname, '../public/codexa-showcase.md');

const block = `
## 🧩 Fragmento técnico · ${fragmentData.date}

**Emoción**: ${fragmentData.emotion} · **Rol**: ${fragmentData.role}  
**Acción sugerida**: ${fragmentData.action}

🪶 "${fragmentData.phrase}"
`;

fs.appendFileSync(showcasePath, block);
console.log('✅ Fragmento técnico registrado en codexa-showcase.md');