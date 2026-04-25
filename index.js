require('dotenv').config();
const express = require('express');
const app = express();

// Biến cục bộ để làm id tự tăng cho user
let nextUserId = 1;

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Middleware logger
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};
app.use(logger);

// 2. Middleware checkAge
const checkAge = (req, res, next) => {
  const age = parseInt(req.query.age);
  if (!age || age < 18) {
    // Sửa thành status 400 theo đúng mô tả HTML
    return res.status(400).json({ error: "Bạn chưa đủ 18 tuổi" });
  }
  next();
};

// Route GET: Lấy thông tin
app.get('/api/info', checkAge, (req, res) => {
  const { name, age } = req.query;
  res.json({
    name: name,
    age: parseInt(age),
    message: `Chào mừng ${name}!`
  });
});

// Route POST: Đăng ký người dùng
app.post('/api/register', (req, res) => {
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    return res.status(400).json({ error: "Vui lòng điền đầy đủ" });
  }

  // Trả về dữ liệu với id tự tăng
  res.json({
    id: nextUserId++,
    name: name,
    age: parseInt(age),
    email: email
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});