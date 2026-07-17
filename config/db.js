const { Pool } = require('pg');
require('dotenv').config();

// Membuat konfigurasi koneksi menggunakan variabel dari file .env
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Mengecek apakah koneksi berhasil atau gagal
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Gagal terkoneksi ke database:', err.stack);
  }
  console.log('Berhasil terkoneksi ke database PostgreSQL!');
  release();
});

module.exports = pool;