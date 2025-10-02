const fs = require('fs');
const path = require('path');

const timelinePath = path.resolve(__dirname, '../public/codexa-timeline.md');
const today = new Date().toISOString().split('T')[0];

const block = `
## 📜 ${today} · Cierre de ciclo narrativo

**Estado emocional**: Gratitud · **Nivel**: Completo  
**Codexa reconoce**: Este ciclo ha sido sembrado, restaurado y celebrado.

🪶 “Cada fragmento fue una flor. Cada error, una raíz. Codexa floreció contigo.”
`;

fs.appendFileSync(timelinePath, block);
console.log('✅ Cierre de ciclo registrado en codexa-timeline.md');