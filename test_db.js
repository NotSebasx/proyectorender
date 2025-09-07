require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false
});

(async () => {
  try {
    const res = await pool.query('SELECT * FROM usuarios');
    console.log("✅ Conexión exitosa. Usuarios encontrados:");
    console.table(res.rows);
  } catch (err) {
    console.error("❌ Error en la conexión o query:");
    console.error(err);
  } finally {
    await pool.end();
  }
})();
