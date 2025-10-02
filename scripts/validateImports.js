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

function validateImports(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const importRegex = /import\s+.*?['"](.+?)['"]/g;
  let match;
  while ((match = importRegex.exec(content)) !== null) {
    const importPath = match[1];
    if (importPath.startsWith('.') || importPath.startsWith('/')) {
      const resolvedPath = path.resolve(path.dirname(filePath), importPath);
      const extensions = ['', '.js', '.jsx', '.ts', '.tsx', '.css', '.json'];
      const exists = extensions.some(ext => fs.existsSync(resolvedPath + ext));
      if (!exists) {
        console.warn(`❌ Ruta rota en ${filePath} → ${importPath}`);
      }
    }
  }
}

const files = walk(SRC_DIR);
files.forEach(validateImports);
console.log(`✅ Validación completa: ${files.length} archivos escaneados.`);