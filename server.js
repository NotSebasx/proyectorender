const express = require('express');
const db = require('./init_db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

// Salud (prueba rápida)
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola, tu servicio está funcionando 🚀' });
});

// Fecha/Hora (funcionalidad simple)
app.get('/api/hora', (req, res) => {
  res.json({ fecha: new Date().toISOString() });
});

// Usuarios: listar
app.get('/api/usuarios', async (_req, res) => {
  try {
    const r = await db.query('SELECT * FROM usuarios ORDER BY id_usuario ASC');
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// Usuarios: insertar
app.post('/api/usuarios', async (req, res) => {
  const { nombre, correo, password } = req.body;
  try {
    const r = await db.query(
      'INSERT INTO usuarios (nombre, correo, password) VALUES ($1,$2,$3) RETURNING *',
      [nombre, correo, password]
    );
    res.status(201).json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al insertar usuario' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
