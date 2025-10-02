const express = require('express');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const app = express();
app.use(express.json());

app.post('/save-intention', (req, res) => {
  const data = req.body;

  // Guardar intención en scripts/intention-temp.json
  const tempPath = path.resolve(__dirname, '../scripts/intention-temp.json');
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2));

  // Determinar qué script ejecutar
  let script = '';
  if (data.type === 'Fragmento técnico') script = 'registerFragment.js';
  if (data.type === 'Entrada emocional') script = 'registerEmotion.js';
  if (data.type === 'Registro estructural') script = 'registerTimeline.js';

  if (!script) return res.status(400).send('Tipo de intención no reconocido');

  // Ejecutar el script
  const scriptPath = path.resolve(__dirname, `../scripts/${script}`);
  exec(`node "${scriptPath}"`, (err, stdout, stderr) => {
    if (err) {
      console.error(stderr);
      return res.status(500).send('Error al ejecutar el script');
    }
    console.log(stdout);
    res.send('✅ Intención registrada correctamente');
  });
});

app.listen(3001, () => {
  console.log('🌱 Codexa backend activo en http://localhost:3001');
});