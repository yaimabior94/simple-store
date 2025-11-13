const db = require('./db');
const bcrypt = require('bcrypt');

function run(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

async function init() {
  try {
    // Users table
    await run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      isAdmin INTEGER DEFAULT 0
    );`);

    // Products
    await run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      description TEXT,
      image TEXT
    );`);

    // Orders
    await run(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      productId INTEGER,
      quantity INTEGER,
      date TEXT,
      FOREIGN KEY(userId) REFERENCES users(id),
      FOREIGN KEY(productId) REFERENCES products(id)
    );`);

    // Seed admin user if not exists
    const adminEmail = 'admin@example.com';
    db.get('SELECT id FROM users WHERE email = ?', [adminEmail], async (err, row) => {
      if (err) throw err;
      if (!row) {
        const hash = await bcrypt.hash('admin123', 10);
        await run('INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, ?)', ['Admin', adminEmail, hash, 1]);
        console.log('Seeded admin user (email: admin@example.com, password: admin123)');
      }
    });

    // Seed regular user
    const userEmail = 'alice@example.com';
    db.get('SELECT id FROM users WHERE email = ?', [userEmail], async (err, row) => {
      if (err) throw err;
      if (!row) {
        const hash = await bcrypt.hash('password', 10);
        await run('INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, ?)', ['Alice', userEmail, hash, 0]);
        console.log('Seeded user Alice (email: alice@example.com, password: password)');
      }
    });

    // Seed products if empty
    db.get('SELECT count(*) as cnt FROM products', [], async (err, row) => {
      if (err) throw err;
      if (row && row.cnt === 0) {
        const items = [
          ['Wireless Mouse', 25, 'Smooth and fast response.', '/img/mouse.png'],
          ['Mechanical Keyboard', 60, 'RGB backlight and durable keys.', '/img/keyboard.png'],
          ['Gaming Headset', 45, 'Noise-cancelling microphone.', '/img/headset.png'],
          ['USB-C Hub', 30, 'Connect multiple devices easily.', '/img/hub.png'],
          ['Webcam 1080p', 50, 'Clear video for meetings and streaming.', '/img/webcam.png']
        ];
        for (const it of items) {
          await run('INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)', it);
        }
        console.log('Seeded products');
      }
    });

  } catch (e) {
    console.error(e);
  } finally {
    setTimeout(()=> process.exit(0), 800);
  }
}

init();
