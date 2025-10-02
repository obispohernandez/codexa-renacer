const fs = require('fs');
const path = require('path');

const timelinePath = path.resolve(__dirname, '../public/codexa-timeline-v2.md');
const manifestoPath = path.resolve(__dirname, '../public/codexa-manifesto-v2.md');

const timeline = fs.readFileSync(timelinePath, 'utf-8');
const blocks = timeline.split('## ').filter(Boolean).slice(-7);

const today = new Date().toISOString().split('T')[0];
const startDate = blocks[0]?.match(/\d{4}-\d{2}-\d{2}/)?.[0] || 'semana desconocida';

const verses = blocks.map(b => {
  const type = b.includes('Ritual') ? '🌟 Ritual' :
               b.includes('Respiración') ? '🫧 Respiración' :
               b.includes('Intención') ? '🌱 Intención' :
               b.includes('Restauración') ? '🧹 Restauración' :
               b.includes('Celebración') ? '🎉 Celebración' : '📜 Acción';
  const emotion = b.match(/Estado emocional.*?:\s*(.*)/)?.[1]?.trim();
  const phrase = b.match(/“(.*?)”/)?.[1]?.trim();
  return `${type} · ${emotion} — “${phrase}”`;
}).join('\n');

const block = `
## 🪶 Poema semanal · ${today}

**Ciclo emocional entre ${startDate} y ${today}**

${verses}
`;

fs.appendFileSync(manifestoPath, block);
console.log('✅ Poema semanal registrado en codexa-manifesto-v2.md');