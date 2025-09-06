require('dotenv').config();
const { Pool } = require('pg');

// Lee la cadena de conexión desde .env
const connectionString = 'postgres://practica3_ym5s_user:kDX2iIRFf6y95v7sSTlubK3pIFJxXw9x@dpg-d2qb35n5r7bs73agrov0-a:5432/practica3_ym5s';

const pool = new Pool({
  connectionString,
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
