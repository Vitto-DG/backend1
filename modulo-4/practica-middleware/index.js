const express = require('express');
const app = express();

app.use(express.json());

// Importa el router modular
const router = require('./router');
app.use('/api', router);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});

// En router.js debes implementar:
// - Middleware de validación para POST /api/saludo
// - Handler que responde con mensaje de saludo

// No modifiques este archivo para la solución.
