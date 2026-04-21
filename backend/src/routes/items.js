const express = require('express');
const db = require('../models/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all items for user
router.get('/', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM items WHERE userId = ? ORDER BY createdAt DESC',
    [req.user.id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(rows);
    }
  );
});

// Create item
router.post('/', authenticateToken, (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  db.run(
    'INSERT INTO items (userId, title, description) VALUES (?, ?, ?)',
    [req.user.id, title, description || ''],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(201).json({ id: this.lastID, userId: req.user.id, title, description });
    }
  );
});

// Update item
router.put('/:id', authenticateToken, (req, res) => {
  const { title, description, completed } = req.body;
  const { id } = req.params;

  db.run(
    'UPDATE items SET title = ?, description = ?, completed = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ? AND userId = ?',
    [title, description, completed, id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Item not found' });
      }
      res.json({ message: 'Item updated' });
    }
  );
});

// Delete item
router.delete('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM items WHERE id = ? AND userId = ?', [id, req.user.id], function(err) {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted' });
  });
});

module.exports = router;
