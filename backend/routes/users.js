const express = require('express');
const { queryAll, queryOne, runSQL } = require('../db');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// GET /api/users
router.get('/', authenticate, authorize('admin'), (req, res) => {
  const users = queryAll('SELECT id, name, email, role, department, created_at FROM users ORDER BY created_at DESC');
  res.json(users);
});

// PUT /api/users/:id
router.put('/:id', authenticate, authorize('admin'), (req, res) => {
  const { name, role, department } = req.body;
  const user = queryOne('SELECT * FROM users WHERE id = ?', [parseInt(req.params.id)]);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  const updates = [];
  const values = [];

  if (name) { updates.push('name = ?'); values.push(name); }
  if (role) { updates.push('role = ?'); values.push(role); }
  if (department !== undefined) { updates.push('department = ?'); values.push(department); }

  if (updates.length === 0) return res.status(400).json({ error: 'No fields to update.' });

  values.push(parseInt(req.params.id));
  runSQL(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);

  const updated = queryOne('SELECT id, name, email, role, department, created_at FROM users WHERE id = ?', [parseInt(req.params.id)]);
  res.json(updated);
});

// DELETE /api/users/:id
router.delete('/:id', authenticate, authorize('admin'), (req, res) => {
  if (parseInt(req.params.id) === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account.' });
  }
  runSQL('DELETE FROM users WHERE id = ?', [parseInt(req.params.id)]);
  res.json({ message: 'User deleted.' });
});

module.exports = router;
