const express = require('express');
const router = express.Router();

const validateName = (req, res, next) => {
  const { name } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({
      error: "El campo 'name' es obligatorio y puede estar vacío."
    });
  }

  next();
};

router.post('/saludo', validateName, (req, res) => {
  const { name } = req.body;
  res.json({
    message: `Hola, ${name}!`
  });
});

module.exports = router;
