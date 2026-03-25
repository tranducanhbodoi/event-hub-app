import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Badge, InputGroup } from 'react-bootstrap';
// 1. Thêm FiEye vào danh sách icon
import { FiSearch, FiEdit2, FiTrash2, FiMapPin, FiClock, FiFilter, FiPlusCircle, FiEye } from 'react-icons/fi';
// 2. Import Link để chuyển trang
import { Link } from 'react-router-dom';
import './Dashboard.css';

const API_URL = 'http://localhost:9999/api';

// Hàm loại bỏ dấu tiếng Việt để tìm kiếm chính xác hơn
const removeAccents = (str) => {
  if (!str) return "";
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
};

function Dashboard() {
  const token = localStorage.getItem('token');
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Tất cả');
  const [editingId, setEditingId] = useState(null);

  // Đã xóa dấu cách thừa ở chữ 'Khác'
  const initEventData = { title: '', description: '', location: '', startTime: '', endTime: '', status: 'Sắp tới', category: 'Khác' };
  const [eventData, setEventData] = useState(initEventData);

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const fetchEvents = async () => {
    const res = await fetch(`${API_URL}/events`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setEvents(await res.json());
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleEventChange = (e) => setEventData({ ...eventData, [e.target.name]: e.target.value });

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const now = new Date();
    const start = new Date(eventData.startTime);
    const end = new Date(eventData.endTime);

    if (start < now && !editingId) {
      alert(" Thời gian bắt đầu không được ở trong quá khứ!");
      return;
    }
    if (end <= start) {
      alert(" Thời gian kết thúc phải diễn ra sau thời gian bắt đầu!");
      return;
    }

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API_URL}/events/${editingId}` : `${API_URL}/events`;

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(eventData),
    });

    if (res.ok) {
      setEventData(initEventData);
      setEditingId(null);
      fetchEvents();
    } else {
      const data = await res.json();
      alert(data.message || "Có lỗi xảy ra!");
    }
  };

  const handleEdit = (evt) => {
    setEditingId(evt._id);
    setEventData({
      title: evt.title, description: evt.description, location: evt.location,
      startTime: new Date(evt.startTime).toISOString().slice(0, 16),
      endTime: new Date(evt.endTime).toISOString().slice(0, 16),
      status: evt.status, category: evt.category
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Đã hoàn thành': return 'success';
      case 'Sắp tới': return 'info';
      case 'Đang diễn ra': return 'warning';
      case 'Đã hủy': return 'danger';
      default: return 'secondary';
    }
  };

  // Nâng cấp bộ lọc tìm kiếm
  const filteredEvents = events.filter(evt => {
    const cleanTitle = removeAccents(evt.title);
    const cleanSearch = removeAccents(search);
    const matchesSearch = cleanTitle.includes(cleanSearch); // Dùng includes để gõ chữ giữa vẫn ra
    const matchesCategory = filterCategory === 'Tất cả' || evt.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-wrapper">
      <Card className="event-card-form p-4">
        <Card.Body>
          <Card.Title className="mb-4 d-flex align-items-center gap-2 fs-4" style={{ color: '#1C2C5B' }}>
            {editingId ? <FiEdit2 /> : <FiPlusCircle />}
            {editingId ? 'Cập nhật sự kiện' : 'Thêm sự kiện mới'}
          </Card.Title>
          <Form onSubmit={handleEventSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Tên sự kiện</Form.Label>
              <Form.Control type="text" name="title" placeholder="Hôm nay bạn làm gì?..." value={eventData.title} onChange={handleEventChange} required />
            </Form.Group>

            <Row className="mb-3 g-3">
              <Col md={6}>
                <Form.Label>Bắt đầu lúc</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="startTime"
                  min={editingId ? undefined : getMinDateTime()}
                  value={eventData.startTime}
                  onChange={handleEventChange}
                  required
                />
              </Col>
              <Col md={6}>
                <Form.Label>Kết thúc lúc</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="endTime"
                  min={eventData.startTime || (editingId ? undefined : getMinDateTime())}
                  value={eventData.endTime}
                  onChange={handleEventChange}
                  required
                />
              </Col>
            </Row>

            <Row className="mb-4 g-3">
              <Col md={4}>
                <Form.Label>Địa điểm</Form.Label>
                <Form.Control type="text" name="location" placeholder="Ở đâu thế?" value={eventData.location} onChange={handleEventChange} />
              </Col>
              <Col md={4}>
                <Form.Label>Danh mục</Form.Label>
                <Form.Select name="category" value={eventData.category} onChange={handleEventChange}>
                  {/* Căn chỉnh lại value cho chuẩn xác, không có khoảng trắng thừa */}
                  <option value="Công việc">Công việc</option>
                  <option value="Cá nhân">Cá nhân</option>
                  <option value="Học tập">Học tập</option>
                  <option value="Gia đình">Gia đình</option>
                  <option value="Khác">Khác</option>
                </Form.Select>
              </Col>
              <Col md={4}>
                <Form.Label>Trạng thái</Form.Label>
                <Form.Select name="status" value={eventData.status} onChange={handleEventChange} disabled={!editingId}>
                  <option value="Sắp tới">Sắp tới</option>
                  <option value="Đang diễn ra">Đang diễn ra</option>
                  <option value="Đã hoàn thành">Đã hoàn thành</option>
                  <option value="Đã hủy">Đã hủy</option>
                </Form.Select>
              </Col>
            </Row>

            <Form.Group className="mb-4">
              <Form.Label>Ghi chú</Form.Label>
              <Form.Control as="textarea" rows={2} name="description" placeholder="Chi tiết hơn một chút..." value={eventData.description} onChange={handleEventChange} />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit" className="btn-mancity">
                {editingId ? 'Cập nhật ngay' : 'Tạo sự kiện'}
              </Button>
              {editingId && (
                <Button variant="light" className="rounded-pill px-4 border" onClick={() => { setEditingId(null); setEventData(initEventData); }}>Hủy bỏ</Button>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h4 className="fw-bold mb-0" style={{ color: '#1C2C5B' }}>Danh sách sự kiện</h4>
        <div className="d-flex gap-2">
          <InputGroup style={{ width: '180px' }}>
            <InputGroup.Text className="bg-white border-end-0"><FiFilter style={{ color: '#6CABDD' }} /></InputGroup.Text>
            <Form.Select className="border-start-0 ps-0" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="Tất cả">Tất cả</option>
              <option value="Công việc">Công việc</option>
              <option value="Cá nhân">Cá nhân</option>
              <option value="Học tập">Học tập</option>
              <option value="Gia đình">Gia đình</option>
              <option value="Khác">Khác</option>
            </Form.Select>
          </InputGroup>
          <InputGroup style={{ width: '220px' }}>
            <InputGroup.Text className="bg-white border-end-0"><FiSearch style={{ color: '#6CABDD' }} /></InputGroup.Text>
            <Form.Control className="border-start-0 ps-0" placeholder="Tìm tên..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </InputGroup>
        </div>
      </div>

      <Row className="g-3">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm text-muted">Chưa có sự kiện nào phù hợp.</div>
        ) : (
          filteredEvents.map((evt) => (
            <Col md={12} key={evt._id}>
              <Card className="event-item-card p-3">
                <Card.Body className="d-flex justify-content-between align-items-center flex-wrap gap-3 p-0">
                  <div style={{ flex: 1 }}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <h5 className="mb-0 fw-bold">{evt.title}</h5>
                      <Badge bg="light" className="text-dark border badge-custom">
                        {evt.category.replace(/^[^a-zA-Z0-9\s]+\s/, '')}
                      </Badge>
                      <Badge bg={getStatusBadge(evt.status)} className="badge-custom">{evt.status}</Badge>
                    </div>
                    <div className="text-muted small d-flex gap-3">
                      <span><FiClock className="me-1" /> {new Date(evt.startTime).toLocaleString('vi-VN')}</span>
                      {evt.location && <span><FiMapPin className="me-1" /> {evt.location}</span>}
                    </div>
                  </div>

                  {/* KHU VỰC CÁC NÚT BẤM (Thêm nút Xem) */}
                  <div className="d-flex gap-2">
                    <Link to={`/event/${evt._id}`}>
                      <Button variant="outline-info" className="btn-action">
                        <FiEye />
                      </Button>
                    </Link>
                    <Button variant="outline-primary" className="btn-action" onClick={() => handleEdit(evt)}><FiEdit2 /></Button>
                    <Button variant="outline-danger" className="btn-action" onClick={() => { if (window.confirm('Xóa nhé?')) fetch(`${API_URL}/events/${evt._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).then(fetchEvents) }}><FiTrash2 /></Button>
                  </div>

                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </div>
  );
}

export default Dashboard;