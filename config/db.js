const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { Pool } = require('pg');

// DEBUG
console.log("USER:", process.env.DB_USER);
console.log("PASS:", process.env.DB_PASSWORD);

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD ? String(process.env.DB_PASSWORD) : 'admin1234',
  port: Number(process.env.DB_PORT) || 5432,
  ssl: {
  rejectUnauthorized: false
}
});

module.exports = pool;