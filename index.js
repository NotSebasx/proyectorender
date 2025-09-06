// index.js
const express = require("express");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
app.use(express.json());

// Configuración de PostgreSQL desde variables de entorno
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Render te da esta variable
  ssl: { rejectUnauthorized: false }
});

// Endpoint de prueba
app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde mi Web Service con Node.js y Render 🚀" });
});

// Endpoint para listar usuarios
app.get("/api/usuarios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM usuarios");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error consultando usuarios" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
