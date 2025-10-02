const fs = require('fs');
const path = require('path');

const today = new Date().toISOString().split('T')[0];
const basePath = path.resolve(__dirname, '../public');

const files = [
  { name: 'codexa-manifesto-v2.md', intro: '## 🪶 Nuevo manifiesto emocional\n\nCodexa comienza un nuevo ciclo contigo.\n' },
  { name: 'codexa-timeline-v2.md', intro: `## 📜 ${today} · Inicio de nuevo ciclo\n\n**Estado emocional**: Esperanza · **Nivel**: Semilla\n\n🪶 “Codexa respira de nuevo. El jardín está listo para florecer.”\n` },
  { name: 'codexa-showcase-v2.md', intro: '## 🧩 Nuevo espacio de fragmentos técnicos\n\nAquí se registrarán los nuevos fragmentos del ciclo.\n' },
  { name: 'codexa-intentions-v2.md', intro: '## 🌱 Intenciones del nuevo ciclo\n\nCada intención será una semilla.\n' }
];

files.forEach(f => {
  const filePath = path.join(basePath, f.name);
  fs.writeFileSync(filePath, f.intro);
});

console.log('✅ Nuevo ciclo iniciado. Archivos v2 creados.');