const fs = require('fs');
const path = require('path');

const SRC_DIR = path.resolve(__dirname, '../src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else if (file.endsWith('.jsx')) {
      results.push(fullPath);
    }
  });
  return results;
}

function validateCSS(filePath) {
  const baseName = path.basename(filePath, '.jsx');
  const cssPath = path.join(path.dirname(filePath), `${baseName}.css`);
  if (!fs.existsSync(cssPath)) {
    console.warn(`⚠️ Falta CSS para ${baseName} → ${cssPath}`);
  }
}

function validateContext(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  if (filePath.includes('/pages/') && !content.includes('CodexaContext')) {
    console.warn(`⚠️ Página sin conexión a CodexaContext → ${filePath}`);
  }
}

function validateFragments(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  if (filePath.includes('/showcase') && content.includes('fragments')) {
    if (!content.includes('author') || !content.includes('emotion') || !content.includes('type')) {
      console.warn(`⚠️ Fragmentos incompletos en → ${filePath}`);
    }
  }
}

const files = walk(SRC_DIR);
files.forEach(file => {
  validateCSS(file);
  validateContext(file);
  validateFragments(file);
});

console.log(`✅ Validación estructural completa: ${files.length} archivos escaneados.`);