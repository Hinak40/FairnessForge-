// server.js
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // DNS Fix

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
// server.js me line 8 ko is se replace karein:
const userRoutes = require('./src/routes/authRoutes');
const projectRoutes = require('./src/routes/projectRoutes');
const groupRoutes = require('./src/routes/groupRoutes');
const workLogRoutes = require('./src/routes/workLogRoutes');
const evaluationRoutes = require('./src/routes/evaluationRoutes');
const disputeRoutes = require('./src/routes/disputeRoutes');
const fairnessRoutes = require('./src/routes/fairnessRoutes'); // 1. Import Fairness Routes
const errorHandler = require('./src/middleware/errorMiddleware');

const cors = require('cors');
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());


app.get('/', (req, res) => res.send('FairnessForge Backend API is running...'));

// Mount routes
app.use('/api/auth', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/worklogs', workLogRoutes);
app.use('/api/evaluations', evaluationRoutes);
app.use('/api/disputes', disputeRoutes);
app.use('/api/fairness', fairnessRoutes); // 2. Mount Fairness Routes

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));