const express = require('express');
const { queryAll, queryOne, runSQL } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/entries?weekId=&sectionId=
router.get('/', authenticate, (req, res) => {
  const { weekId, sectionId } = req.query;
  if (!weekId) return res.status(400).json({ error: 'weekId is required.' });

  let query = `SELECT e.*, u.name as creator_name, u.department as creator_department
    FROM entries e LEFT JOIN users u ON e.created_by = u.id WHERE e.week_id = ?`;
  const params = [parseInt(weekId)];

  if (sectionId) {
    query += ' AND e.section_id = ?';
    params.push(parseInt(sectionId));
  }

  query += ' ORDER BY e.section_id, e.created_at ASC';

  const entries = queryAll(query, params);
  const parsed = entries.map(e => ({ ...e, data: JSON.parse(e.data || '{}') }));
  res.json(parsed);
});

// POST /api/entries
router.post('/', authenticate, (req, res) => {
  const { section_id, week_id, data } = req.body;

  if (!section_id || !week_id || !data) {
    return res.status(400).json({ error: 'section_id, week_id, and data are required.' });
  }

  if (section_id < 1 || section_id > 17) {
    return res.status(400).json({ error: 'section_id must be between 1 and 17.' });
  }

  const week = queryOne('SELECT * FROM weeks WHERE id = ?', [parseInt(week_id)]);
  if (!week) return res.status(404).json({ error: 'Week not found.' });

  if (week.status === 'approved' && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Cannot modify an approved week.' });
  }

  const result = runSQL(
    'INSERT INTO entries (section_id, week_id, data, created_by) VALUES (?, ?, ?, ?)',
    [parseInt(section_id), parseInt(week_id), JSON.stringify(data), req.user.id]
  );

  const entry = queryOne(
    'SELECT e.*, u.name as creator_name FROM entries e LEFT JOIN users u ON e.created_by = u.id WHERE e.id = ?',
    [result.lastInsertRowid]
  );

  res.status(201).json({ ...entry, data: JSON.parse(entry.data) });
});

// PUT /api/entries/:id
router.put('/:id', authenticate, (req, res) => {
  const { data } = req.body;
  if (!data) return res.status(400).json({ error: 'data is required.' });

  const entry = queryOne('SELECT * FROM entries WHERE id = ?', [parseInt(req.params.id)]);
  if (!entry) return res.status(404).json({ error: 'Entry not found.' });

  if (entry.created_by !== req.user.id && req.user.role === 'faculty') {
    return res.status(403).json({ error: 'You can only edit your own entries.' });
  }

  runSQL('UPDATE entries SET data = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [JSON.stringify(data), parseInt(req.params.id)]);

  const updated = queryOne(
    'SELECT e.*, u.name as creator_name FROM entries e LEFT JOIN users u ON e.created_by = u.id WHERE e.id = ?',
    [parseInt(req.params.id)]
  );

  res.json({ ...updated, data: JSON.parse(updated.data) });
});

// DELETE /api/entries/:id
router.delete('/:id', authenticate, (req, res) => {
  const entry = queryOne('SELECT * FROM entries WHERE id = ?', [parseInt(req.params.id)]);
  if (!entry) return res.status(404).json({ error: 'Entry not found.' });

  if (entry.created_by !== req.user.id && req.user.role === 'faculty') {
    return res.status(403).json({ error: 'You can only delete your own entries.' });
  }

  runSQL('DELETE FROM entries WHERE id = ?', [parseInt(req.params.id)]);
  res.json({ message: 'Entry deleted successfully.' });
});

module.exports = router;
