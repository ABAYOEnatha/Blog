const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/posts', async (req, res) => {
  try {
    const { category, tag, author } = req.query;
    let sql = `SELECT p.id, p.title, p.slug, p.content, p.status, p.created_at, c.name as category, t.name as tag, u.name as author
               FROM posts p
               LEFT JOIN categories c ON p.category_id = c.id
               LEFT JOIN tags t ON p.tag_id = t.id
               LEFT JOIN users u ON p.author_id = u.id
               WHERE p.status = 'published'`;
    const params = [];
    if (category) {
      sql += ' AND c.name = ?';
      params.push(category);
    }
    if (tag) {
      sql += ' AND t.name = ?';
      params.push(tag);
    }
    if (author) {
      sql += ' AND u.name = ?';
      params.push(author);
    }
    sql += ' ORDER BY p.created_at DESC';
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/posts/slug/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const [rows] = await pool.execute(
      `SELECT p.id, p.title, p.slug, p.content, p.status, p.created_at, c.name as category, t.name as tag, u.name as author
       FROM posts p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN tags t ON p.tag_id = t.id
       LEFT JOIN users u ON p.author_id = u.id
       WHERE p.slug = ? AND p.status = 'published' LIMIT 1`,
      [slug]
    );
    if (!rows || rows.length === 0) return res.status(404).json({ error: 'Post not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
