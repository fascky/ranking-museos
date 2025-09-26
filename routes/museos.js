const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /museos → obtener todos los museos ordenados por visitas DESC
router.get('/', (req, res) => {
  const query = 'SELECT * FROM museums ORDER BY visits DESC';

  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Error al obtener museos:', err);
      return res.status(500).json({ error: 'Error al obtener museos' });
    }
    res.json(results);
  });
});

module.exports = router;
