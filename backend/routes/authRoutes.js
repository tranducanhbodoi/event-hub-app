const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Kiểm tra xem đã lấy đúng hàm chưa
console.log("Hàm Register:", authController.register);
console.log("Hàm Login:", authController.login);

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;