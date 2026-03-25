import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Badge, Row, Col } from 'react-bootstrap';
import { FiClock, FiMapPin, FiArrowLeft, FiTag, FiInfo } from 'react-icons/fi';

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`http://localhost:9999/api/events/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setEvent(data))
    .catch(err => console.log(err));
  }, [id, token]);

  if (!event) return <div className="text-center mt-5">Đang tải dữ liệu...</div>;

  return (
    <Container className="py-5" style={{ maxWidth: '800px' }}>
      <Button variant="link" className="text-decoration-none mb-4 p-0" onClick={() => navigate(-1)} style={{color: '#6CABDD'}}>
        <FiArrowLeft /> Quay lại danh sách
      </Button>

      <Card className="border-0 shadow-lg" style={{ borderRadius: '25px', overflow: 'hidden' }}>
        <div style={{ height: '10px', background: '#6CABDD' }}></div>
        <Card.Body className="p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div>
              <h1 className="fw-bold mb-2" style={{ color: '#1C2C5B' }}>{event.title}</h1>
              <Badge bg="info" className="me-2 px-3 py-2 rounded-pill">{event.category}</Badge>
              <Badge bg="secondary" className="px-3 py-2 rounded-pill">{event.status}</Badge>
            </div>
          </div>

          <hr className="my-4" style={{ opacity: 0.1 }} />

          <Row className="gy-4">
            <Col md={6}>
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 rounded-circle" style={{ background: 'rgba(108, 171, 221, 0.1)', color: '#6CABDD' }}>
                  <FiClock size={24} />
                </div>
                <div>
                  <div className="small text-muted">Thời gian</div>
                  <div className="fw-bold text-dark">
                    {new Date(event.startTime).toLocaleString('vi-VN')} <br/>
                    <span className="text-muted fw-normal">đến</span> {new Date(event.endTime).toLocaleString('vi-VN')}
                  </div>
                </div>
              </div>
            </Col>

            <Col md={6}>
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 rounded-circle" style={{ background: 'rgba(108, 171, 221, 0.1)', color: '#6CABDD' }}>
                  <FiMapPin size={24} />
                </div>
                <div>
                  <div className="small text-muted">Địa điểm</div>
                  <div className="fw-bold text-dark">{event.location || 'Chưa xác định'}</div>
                </div>
              </div>
            </Col>

            <Col md={12}>
              <div className="d-flex gap-3">
                <div className="p-3 rounded-circle" style={{ background: 'rgba(108, 171, 221, 0.1)', color: '#6CABDD', height: 'fit-content' }}>
                  <FiInfo size={24} />
                </div>
                <div>
                  <div className="small text-muted">Ghi chú chi tiết</div>
                  <p className="mt-2 text-secondary" style={{ lineHeight: '1.8', whiteSpace: 'pre-line' }}>
                    {event.description || 'Không có ghi chú thêm cho sự kiện này.'}
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default EventDetail;