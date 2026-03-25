const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  location: { type: String, default: 'Chưa xác định' },
  status: { type: String, enum: ['Sắp tới', 'Đang diễn ra', 'Đã hoàn thành', 'Đã hủy'], default: 'Sắp tới' },
  category: { type: String, enum: ['Công việc', 'Cá nhân', 'Học tập', 'Gia đình', 'Khác'], default: 'Khác' }
}, { timestamps: true });

EventSchema.index({ startTime: 1 });

module.exports = mongoose.model('Event', EventSchema);