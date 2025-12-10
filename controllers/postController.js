const pool = require('../config/db');
const slugify = require('../helpers/slugify');

async function createPost(req, res) {
  try {
    const { title, content, status = 'draft', category_id = null, tag_id = null } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'Missing fields' });
    const slug = slugify(title) + '-' + Date.now().toString().slice(-5);
    const [result] = await pool.execute(
      'INSERT INTO posts (title, slug, content, status, category_id, tag_id, author_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())',
      [title, slug, content, status, category_id, tag_id, req.user.id]
    );
    res.status(201).json({ id: result.insertId, title, slug });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listPostsForUser(req, res) {
  try {
    // admins see all, authors see own posts, readers see only published
    let sql = `SELECT p.id, p.title, p.slug, p.status, p.created_at, c.name as category, t.name as tag, u.name as author
               FROM posts p
               LEFT JOIN categories c ON p.category_id = c.id
               LEFT JOIN tags t ON p.tag_id = t.id
               LEFT JOIN users u ON p.author_id = u.id`;
    const params = [];
    if (req.user.role === 'author') {
      sql += ' WHERE p.author_id = ?';
      params.push(req.user.id);
    } else if (req.user.role === 'reader') {
      sql += " WHERE p.status = 'published'";
    }
    sql += ' ORDER BY p.created_at DESC';
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getPostById(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      `SELECT p.id, p.title, p.slug, p.content, p.status, p.created_at, c.name as category, t.name as tag, u.id as author_id, u.name as author
       FROM posts p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN tags t ON p.tag_id = t.id
       LEFT JOIN users u ON p.author_id = u.id
       WHERE p.id = ? LIMIT 1`,
      [id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Post not found' });
    const post = rows[0];
    // readers can only view published
    if (req.user.role === 'reader' && post.status !== 'published') return res.status(403).json({ error: 'Forbidden' });
    // authors can only view their own non-published posts
    if (req.user.role === 'author' && req.user.id !== post.author_id && post.status !== 'published') return res.status(403).json({ error: 'Forbidden' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updatePost(req, res) {
  try {
    const { id } = req.params;
    const { title, content, status, category_id, tag_id } = req.body;
    const [rows] = await pool.execute('SELECT author_id FROM posts WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Post not found' });
    const post = rows[0];
    if (req.user.role === 'author' && req.user.id !== post.author_id) return res.status(403).json({ error: 'Forbidden' });
    const updates = [];
    const params = [];
    if (title) {
      updates.push('title = ?'); params.push(title);
    }
    if (content) { updates.push('content = ?'); params.push(content); }
    if (status) { updates.push('status = ?'); params.push(status); }
    if (category_id !== undefined) { updates.push('category_id = ?'); params.push(category_id); }
    if (tag_id !== undefined) { updates.push('tag_id = ?'); params.push(tag_id); }
    if (!updates.length) return res.json({ message: 'No changes' });
    params.push(id);
    const sql = `UPDATE posts SET ${updates.join(', ')} WHERE id = ?`;
    await pool.execute(sql, params);
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deletePost(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute('SELECT author_id FROM posts WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Post not found' });
    const post = rows[0];
    if (req.user.role === 'author' && req.user.id !== post.author_id) return res.status(403).json({ error: 'Forbidden' });
    await pool.execute('DELETE FROM posts WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createPost, listPostsForUser, getPostById, updatePost, deletePost };
