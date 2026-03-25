import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button } from 'react-bootstrap';

const API_URL = 'http://localhost:9999/api';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [authForm, setAuthForm] = useState({ username: '', password: '', confirmPassword: '', email: '' });
  const navigate = useNavigate();

  const handleAuthChange = (e) => setAuthForm({ ...authForm, [e.target.name]: e.target.value });

  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && authForm.password !== authForm.confirmPassword) {
      alert('Mật khẩu xác nhận không khớp! Vui lòng nhập lại.');
      return;
    }

    const endpoint = isLogin ? '/login' : '/register';
    
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm),
      });
      const data = await res.json();
      
      if (res.ok) {
        if (isLogin) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', data.username);
          // Load thẳng vào trang tổng quan
          window.location.href = '/home'; 
        } else {
          alert('Đăng ký thành công! Hãy đăng nhập nhé.');
          setIsLogin(true);
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Lỗi kết nối đến server");
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', maxWidth: '992px' }}>
      <Card className="shadow-lg border-0" style={{ width: '100%', maxWidth: '420px', borderRadius: '15px' }}>
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <h2 className="text-primary fw-bold mb-1">EventHub</h2>
            <p className="text-muted">{isLogin ? 'Chào mừng quay trở lại!' : 'Tạo tài khoản mới'}</p>
          </div>

          <Form onSubmit={handleAuthSubmit}>
            {/* TÊN ĐĂNG NHẬP (Luôn hiện) */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Tên đăng nhập</Form.Label>
              <Form.Control type="text" name="username" onChange={handleAuthChange} required placeholder="Nhập tên đăng nhập..." />
            </Form.Group>

            {/* EMAIL (Chỉ hiện khi Đăng ký) */}
            {!isLogin && (
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small">Email</Form.Label>
                <Form.Control type="email" name="email" onChange={handleAuthChange} required placeholder="Nhập email của bạn..." />
              </Form.Group>
            )}

            {/* MẬT KHẨU (Luôn hiện) */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Mật khẩu</Form.Label>
              <Form.Control type="password" name="password" onChange={handleAuthChange} required placeholder="••••••••" />
            </Form.Group>

            {/* XÁC NHẬN MẬT KHẨU (Chỉ hiện khi Đăng ký) */}
            {!isLogin && (
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold small">Xác nhận mật khẩu</Form.Label>
                <Form.Control type="password" name="confirmPassword" onChange={handleAuthChange} required placeholder="••••••••" />
              </Form.Group>
            )}

            <Button variant="primary" type="submit" className="w-100 fw-bold py-2 mt-2" style={{ borderRadius: '8px' }}>
              {isLogin ? 'Đăng Nhập' : 'Tạo Tài Khoản'}
            </Button>
          </Form>

          <p className="text-center mt-4 mb-0 text-muted small">
            {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
            <span style={{ cursor: 'pointer', color: '#0d6efd', fontWeight: 'bold' }} onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
            </span>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Auth;