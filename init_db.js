// test_db.js
const { Pool } = require('pg');
require('dotenv').config(); // asegúrate de tener esto al inicio

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // necesario para Render
  }
});

(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('✅ Conexión exitosa:', res.rows);
  } catch (err) {
    console.error('❌ Error en la conexión o query:', err);
  } finally {
    await pool.end();
  }
})();
