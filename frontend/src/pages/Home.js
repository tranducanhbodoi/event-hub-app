import React, { useState, useEffect } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { FiActivity, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:9999/api';

function Home() {
  const [stats, setStats] = useState({ total: 0, upcoming: 0, ongoing: 0, completed: 0 });
  
  const rawUsername = localStorage.getItem('username');
  const displayName = typeof rawUsername === 'string' ? rawUsername.split('@')[0] : 'Bạn';

  useEffect(() => {
    const fetchEvents = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const res = await fetch(`${API_URL}/events`, { 
          headers: { Authorization: `Bearer ${token}` } 
        });
        if (res.ok) {
          const events = await res.json();
          if (Array.isArray(events)) {
            setStats({
              total: events.length,
              upcoming: events.filter(e => e.status === 'Sắp tới').length,
              ongoing: events.filter(e => e.status === 'Đang diễn ra').length,
              completed: events.filter(e => e.status === 'Đã hoàn thành').length,
            });
          }
        }
      } catch (error) {
        console.error("Lỗi lấy dữ liệu", error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold">Xin chào, {displayName}!</h2>
        <p className="text-muted">Dưới đây là tổng quan lịch trình của bạn hôm nay.</p>
      </div>

      <Row className="g-4 mb-5">
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-card rounded-4">
            <Card.Body className="p-4 d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                <FiActivity size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="fw-bold mb-0">{stats.total}</h3>
                <span className="text-muted small fw-semibold">Tổng sự kiện</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-card rounded-4">
            <Card.Body className="p-4 d-flex align-items-center">
              <div className="bg-info bg-opacity-10 p-3 rounded-circle me-3">
                <FiClock size={24} className="text-info" />
              </div>
              <div>
                <h3 className="fw-bold mb-0">{stats.upcoming}</h3>
                <span className="text-muted small fw-semibold">Sắp diễn ra</span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-card rounded-4">
            <Card.Body className="p-4 d-flex align-items-center">
              <div className="bg-warning bg-opacity-10 p-3 rounded-circle me-3">
                <FiAlertCircle size={24} className="text-warning" />
              </div>
              <div>
                <h3 className="fw-bold mb-0">{stats.ongoing}</h3>
                <span className="text-muted small fw-semibold">Đang diễn ra</span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-card rounded-4">
            <Card.Body className="p-4 d-flex align-items-center">
              <div className="bg-success bg-opacity-10 p-3 rounded-circle me-3">
                <FiCheckCircle size={24} className="text-success" />
              </div>
              <div>
                <h3 className="fw-bold mb-0">{stats.completed}</h3>
                <span className="text-muted small fw-semibold">Đã hoàn thành</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="text-center p-5 bg-white rounded-4 shadow-sm">
        <img src="https://cdn-icons-png.flaticon.com/512/2693/2693507.png" alt="calendar" width="120" className="mb-3 opacity-75" />
        <h4>Quản lý thời gian hiệu quả</h4>
        <p className="text-muted mb-4">Lên kế hoạch cho các công việc và sự kiện của bạn ngay hôm nay.</p>
        <Link to="/dashboard" className="btn btn-primary fw-bold px-4 py-2 rounded-pill shadow-sm">
          Đến trang Sự kiện ngay
        </Link>
      </div>
    </div>
  );
}

export default Home;