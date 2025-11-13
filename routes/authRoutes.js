const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const router = express.Router();

router.get('/login', (req, res) => res.render('auth/login'));
router.get('/register', (req, res) => res.render('auth/register'));

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.render('auth/register', { error: 'All fields required' });
  const hash = await bcrypt.hash(password, 10);
  db.run('INSERT INTO users (name,email,password) VALUES (?,?,?)', [name,email,hash], function(err) {
    if (err) return res.render('auth/register', { error: 'Email already used' });
    req.session.user = { id: this.lastID, name, email, isAdmin: 0 };
    res.redirect('/');
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.render('auth/login', { error: 'All fields required' });
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) return res.render('auth/login', { error: 'Server error' });
    if (!user) return res.render('auth/login', { error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.render('auth/login', { error: 'Invalid credentials' });
    req.session.user = { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin };
    res.redirect('/');
  });
});

router.post('/logout', (req, res) => {
  req.session.destroy(()=> res.redirect('/'));
});

module.exports = router;
