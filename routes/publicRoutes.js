const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM products LIMIT 4', [], (err, products) => {
    if (err) return res.render('index', { products: [] });
    res.render('index', { products });
  });
});

router.get('/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, products) => {
    if (err) return res.render('products', { products: [] });
    res.render('products', { products });
  });
});

router.get('/product/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, product) => {
    if (err || !product) return res.status(404).render('404');
    res.render('product', { product });
  });
});

module.exports = router;
