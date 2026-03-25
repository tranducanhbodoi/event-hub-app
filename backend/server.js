require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api', authRoutes);
app.use('/api/events', eventRoutes);

const PORT = process.env.PORT || 9999;
app.listen(PORT, () => console.log(`Backend chạy tại port ${PORT}`));