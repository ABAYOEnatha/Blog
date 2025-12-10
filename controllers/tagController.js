const pool = require('../config/db');

async function createTag(req, res) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Missing name' });
    const [exists] = await pool.execute('SELECT id FROM tags WHERE name = ?', [name]);
    if (exists.length) return res.status(400).json({ error: 'Tag exists' });
    const [result] = await pool.execute('INSERT INTO tags (name, created_at) VALUES (?, NOW())', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listTags(req, res) {
  try {
    const [rows] = await pool.execute('SELECT id, name, created_at FROM tags');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateTag(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    await pool.execute('UPDATE tags SET name = ? WHERE id = ?', [name, id]);
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteTag(req, res) {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM tags WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createTag, listTags, updateTag, deleteTag };
