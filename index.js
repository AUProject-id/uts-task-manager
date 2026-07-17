const express = require('express');
const app = express();
require('dotenv').config();

// Memanggil controller yang baru saja kita buat
const taskController = require('./controllers/taskController');

const PORT = process.env.PORT || 3000;

// Middleware JSON
app.use(express.json());

// =========================================================
// SPESIFIKASI FITUR: Middleware Logging Kustom (Wajib)
// =========================================================
app.use((req, res, next) => {
  const waktu = new Date().toISOString();
  console.log(`[${waktu}] ${req.method} ke ${req.url}`);
  next(); 
});

// =========================================================
// DAFTAR ENDPOINT TUGAS UTS (Wajib)
// =========================================================
app.get('/tasks', taskController.getAllTasks);          // Mengambil semua daftar tugas
app.get('/tasks/:id', taskController.getTaskById);      // Mengambil satu tugas berdasarkan ID
app.post('/tasks', taskController.createTask);          // Menambah tugas baru
app.put('/tasks/:id', taskController.updateTask);       // Mengupdate data tugas
app.delete('/tasks/:id', taskController.deleteTask);    // Menghapus tugas

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server running menggunakan nodemon di port ${PORT}`);
});