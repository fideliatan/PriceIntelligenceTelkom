import express from 'express';
import mysql from 'mysql2';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi ke MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // ganti sesuai user DB kamu
  password: '', // ganti sesuai password DB kamu
  database: 'pricing_competitor' // buat database ini dulu di MySQL
});

// Route Sign Up
app.post('/signup', async (req, res) => {
  const { nama, email, telepon, regional, wilayah, password } = req.body;

  if (!nama || !email || !telepon || !regional || !wilayah || !password) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (result.length > 0) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (nama, email, telepon, regional, wilayah, password) VALUES (?, ?, ?, ?, ?, ?)",
      [nama, email, telepon, regional, wilayah, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ message: "Gagal daftar" });
        res.json({ message: "Pendaftaran berhasil" });
      }
    );
  });
});

// Route Login
// Route Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (result.length === 0) {
      return res.status(400).json({ message: "Email atau password salah" });
    }

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Email atau password salah" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      "SECRET_KEY",
      { expiresIn: '1h' }
    );

    res.json({
      message: "Login berhasil",
      token,
      user: {
        id: user.id,
        email: user.email,
        nama: user.nama
      }
    });
  });
});


// ✅ Middleware untuk verifikasi token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, "SECRET_KEY", (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// ✅ Route ambil profil user (di luar login)
app.get('/profile', authenticateToken, (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT id, nama, email, telepon, regional, wilayah FROM users WHERE id = ?", 
    [userId], 
    (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });
      if (result.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });
      res.json(result[0]);
    }
  );
});

app.listen(5000, () => console.log("Server berjalan di port 5000"));
