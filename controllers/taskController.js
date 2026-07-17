// controllers/taskController.js
const pool = require('../config/db'); // Mengambil koneksi database database

// 1. GET /tasks - Mengambil semua daftar tugas
const getAllTasks = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// 2. GET /tasks/:id - Mengambil satu tugas berdasarkan ID
const getTaskById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    
    // ==========================================
    // SPESIFIKASI FITUR: Error Handling (Status 404)
    // ==========================================
    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Tugas dengan ID ${id} tidak ditemukan` });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// 3. POST /tasks - Menambah tugas baru
const createTask = async (req, res) => {
  const { title, description } = req.body;

  // ==========================================
  // SPESIFIKASI FITUR: Validasi Input (Status 400)
  // ==========================================
  if (!title || title.trim() === '') {
    return res.status(400).json({ message: "Field 'title' tidak boleh kosong atau hanya berisi spasi" });
  }

  try {
    const result = await pool.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title, description]
    );
    res.status(201).json({ message: 'Tugas berhasil ditambahkan', data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// 4. PUT /tasks/:id - Mengupdate data tugas
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, is_completed } = req.body;

  try {
    // Cek dulu apakah datanya ada di database sebelum di-update
    const checkTask = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (checkTask.rows.length === 0) {
      return res.status(404).json({ message: `Gagal update, tugas dengan ID ${id} tidak ditemukan` });
    }

    // Jalankan query update
    const result = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, is_completed = $3 WHERE id = $4 RETURNING *',
      [title || checkTask.rows[0].title, description, is_completed, id]
    );

    res.status(200).json({ message: 'Tugas berhasil diperbarui', data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// 5. DELETE /tasks/:id - Menghapus tugas
const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

    // ==========================================
    // SPESIFIKASI FITUR: Error Handling (Status 404)
    // ==========================================
    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Gagal menghapus, tugas dengan ID ${id} tidak ditemukan` });
    }

    res.status(200).json({ message: `Tugas dengan ID ${id} berhasil dihapus` });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// Export semua fungsi agar bisa dipakai di index.js
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};