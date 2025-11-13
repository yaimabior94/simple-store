const express = require('express');
const db = require('../db');
const router = express.Router();

function requireAdmin(req, res, next) {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).render('403');
  next();
}

router.get('/', requireAdmin, (req, res) => {
  // simple dashboard: counts
  db.get('SELECT COUNT(*) as users FROM users', [], (err, urow) => {
    db.get('SELECT COUNT(*) as products FROM products', [], (err, prow) => {
      db.get('SELECT COUNT(*) as orders FROM orders', [], (err, orow) => {
        res.render('admin/dashboard', { stats: { users: urow.users, products: prow.products, orders: orow.orders } });
      });
    });
  });
});

// manage products list
router.get('/products', requireAdmin, (req, res) => {
  db.all('SELECT * FROM products', [], (err, products) => {
    res.render('admin/products', { products });
  });
});

router.post('/products', requireAdmin, (req, res) => {
  const { name, price, description, image } = req.body;
  db.run('INSERT INTO products (name,price,description,image) VALUES (?,?,?,?)', [name,price,description,image||'/img/placeholder.png'], function(err) {
    res.redirect('/admin/products');
  });
});

module.exports = router;
