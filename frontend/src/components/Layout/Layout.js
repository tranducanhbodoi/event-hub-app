import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import { FiHome, FiCalendar, FiUser, FiLogOut } from 'react-icons/fi';
import './Layout.css';

function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  // Tạo biến icon để tránh lỗi cache của react-icons
  const CalendarIcon = FiCalendar;

  return (
    <>
      <div className="custom-navbar">
        <Container style={{ maxWidth: '992px' }} className="d-flex justify-content-between align-items-center">
          <Link to="/home" className="nav-brand">
            <CalendarIcon size={28} color="#0d6efd" /> 
            <span>Event</span>Hub
          </Link>
          
          <div className="nav-links">
            <Link to="/home" className={`nav-item ${isActive('/home')}`}>
              <FiHome className="me-2" /> Tổng quan
            </Link>
            <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>
              <CalendarIcon className="me-2" /> Sự kiện
            </Link>
            
            <div className="ms-3 ps-3 border-start d-flex align-items-center gap-3">
              <span className="fw-bold text-dark">
                <FiUser className="me-1"/> {username || 'Người dùng'}
              </span>
              <Button variant="danger" size="sm" className="rounded-pill px-3 fw-bold" onClick={handleLogout}>
                <FiLogOut /> Thoát
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <div className="main-content">
        {children}
      </div>
    </>
  );
}

export default Layout;