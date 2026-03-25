// routes/eventRoutes.js
const express = require('express');
const router = express.Router();
const { getEvents, createEvent, updateEvent, deleteEvent,getEventById } = require('../controllers/eventController');
const authMiddleware = require('../middleware/authMiddleware');
router.use(authMiddleware);
router.get('/', getEvents);
router.post('/', createEvent);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);
router.get('/:id', getEventById); 
module.exports = router;