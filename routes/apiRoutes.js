const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, products) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(products);
  });
});

router.get('/product/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, product) => {
    if (err || !product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  });
});

router.post('/order', (req, res) => {
  const { userId, productId, quantity } = req.body;
  if (!userId || !productId || !quantity) return res.status(400).json({ message: 'Missing fields' });
  const date = new Date().toISOString();
  db.run('INSERT INTO orders (userId,productId,quantity,date) VALUES (?,?,?,?)', [userId, productId, quantity, date], function(err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    db.get('SELECT * FROM orders WHERE id = ?', [this.lastID], (err, order) => {
      res.status(201).json({ order });
    });
  });
});

module.exports = router;
