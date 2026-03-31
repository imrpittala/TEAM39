const express = require('express');
const { queryAll, queryOne, runSQL } = require('../db');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// GET /api/weeks
router.get('/', authenticate, (req, res) => {
  let weeks;
  if (req.user.role === 'admin') {
    weeks = queryAll('SELECT w.*, u.name as creator_name FROM weeks w LEFT JOIN users u ON w.created_by = u.id ORDER BY w.week_start DESC');
  } else {
    weeks = queryAll('SELECT w.*, u.name as creator_name FROM weeks w LEFT JOIN users u ON w.created_by = u.id WHERE w.department = ? ORDER BY w.week_start DESC', [req.user.department]);
  }

  // Get entry counts per section for each week
  const entryCounts = queryAll('SELECT week_id, section_id, COUNT(*) as count FROM entries GROUP BY week_id, section_id');

  const countMap = {};
  entryCounts.forEach(({ week_id, section_id, count }) => {
    if (!countMap[week_id]) countMap[week_id] = {};
    countMap[week_id][section_id] = count;
  });

  weeks = weeks.map(w => ({ ...w, section_counts: countMap[w.id] || {} }));
  res.json(weeks);
});

// POST /api/weeks
router.post('/', authenticate, authorize('admin', 'coordinator'), (req, res) => {
  const { week_start, week_end, department, college_name, college_address, accreditations } = req.body;
  if (!week_start || !week_end) {
    return res.status(400).json({ error: 'Start and end dates are required.' });
  }

  const dept = department || req.user.department;
  const overlap = queryOne('SELECT id FROM weeks WHERE department = ? AND NOT (week_end < ? OR week_start > ?)', [dept, week_start, week_end]);

  if (overlap) {
    return res.status(409).json({ error: 'A week already exists for this date range in this department.' });
  }

  const result = runSQL(
    'INSERT INTO weeks (week_start, week_end, department, college_name, college_address, accreditations, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [week_start, week_end, dept, college_name || '', college_address || '', accreditations || '', req.user.id]
  );

  const week = queryOne('SELECT * FROM weeks WHERE id = ?', [result.lastInsertRowid]);
  res.status(201).json(week);
});

// PUT /api/weeks/:id
router.put('/:id', authenticate, authorize('admin', 'coordinator'), (req, res) => {
  const { status, college_name, college_address, accreditations } = req.body;
  const week = queryOne('SELECT * FROM weeks WHERE id = ?', [parseInt(req.params.id)]);
  if (!week) return res.status(404).json({ error: 'Week not found.' });

  if (req.user.role !== 'admin' && week.department !== req.user.department) {
    return res.status(403).json({ error: 'Cannot modify weeks from other departments.' });
  }

  const updates = [];
  const values = [];

  if (status) { updates.push('status = ?'); values.push(status); }
  if (college_name !== undefined) { updates.push('college_name = ?'); values.push(college_name); }
  if (college_address !== undefined) { updates.push('college_address = ?'); values.push(college_address); }
  if (accreditations !== undefined) { updates.push('accreditations = ?'); values.push(accreditations); }

  if (updates.length === 0) return res.status(400).json({ error: 'No fields to update.' });

  values.push(parseInt(req.params.id));
  runSQL(`UPDATE weeks SET ${updates.join(', ')} WHERE id = ?`, values);

  const updated = queryOne('SELECT * FROM weeks WHERE id = ?', [parseInt(req.params.id)]);
  res.json(updated);
});

// DELETE /api/weeks/:id
router.delete('/:id', authenticate, authorize('admin'), (req, res) => {
  const week = queryOne('SELECT * FROM weeks WHERE id = ?', [parseInt(req.params.id)]);
  if (!week) return res.status(404).json({ error: 'Week not found.' });

  runSQL('DELETE FROM weeks WHERE id = ?', [parseInt(req.params.id)]);
  res.json({ message: 'Week deleted successfully.' });
});

module.exports = router;
