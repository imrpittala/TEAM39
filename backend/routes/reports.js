const express = require('express');
const { queryAll, queryOne } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/reports/:weekId
router.get('/:weekId', authenticate, (req, res) => {
  const week = queryOne('SELECT * FROM weeks WHERE id = ?', [parseInt(req.params.weekId)]);
  if (!week) return res.status(404).json({ error: 'Week not found.' });

  const entries = queryAll(
    `SELECT e.*, u.name as creator_name, u.department as creator_department
     FROM entries e LEFT JOIN users u ON e.created_by = u.id
     WHERE e.week_id = ? ORDER BY e.section_id, e.created_at ASC`,
    [parseInt(req.params.weekId)]
  );

  // Group entries by section
  const sections = {};
  for (let i = 1; i <= 17; i++) {
    sections[i] = [];
  }

  entries.forEach(entry => {
    sections[entry.section_id].push({ ...entry, data: JSON.parse(entry.data || '{}') });
  });

  const totalSections = 17;
  const completedSections = Object.values(sections).filter(s => s.length > 0).length;

  res.json({
    week,
    sections,
    stats: {
      totalSections,
      completedSections,
      completionPercentage: Math.round((completedSections / totalSections) * 100),
      totalEntries: entries.length
    }
  });
});

module.exports = router;
