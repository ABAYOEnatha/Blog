const pool = require('../config/db');

async function createCategory(req, res) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Missing name' });
    const [exists] = await pool.execute('SELECT id FROM categories WHERE name = ?', [name]);
    if (exists.length) return res.status(400).json({ error: 'Category exists' });
    const [result] = await pool.execute('INSERT INTO categories (name, created_at) VALUES (?, NOW())', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listCategories(req, res) {
  try {
    const [rows] = await pool.execute('SELECT id, name, created_at FROM categories');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    await pool.execute('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM categories WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createCategory, listCategories, updateCategory, deleteCategory };
