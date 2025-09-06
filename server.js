require('dotenv').config();
const express = require('express');
const db = require('./init_db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Web Service funcionando!');
});

// Ejemplo de endpoint para obtener datos de la base
app.get('/users', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM users'); // Cambia 'users' por tu tabla real
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en la base de datos');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
