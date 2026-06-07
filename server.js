const express = require('express');
const { connectDB, sequelize } = require('./config/db');
require('./models/index'); 

const app = express();
app.use(express.json());

// Root Route (Welcome Message)
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Task Master API - Public Access' });
});

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    service: 'Task Master API'
  });
});

// Main Routing Table Entrypoints
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/teams', require('./routes/teamRoutes'));

const PORT = process.env.PORT || 5001;

connectDB().then(async () => {
  await sequelize.sync({ alter: true });
  console.log('🔄 All PostgreSQL tables synchronized via Sequelize.');
  
  app.listen(PORT, () => {
    console.log(`📡 Server running seamlessly on port ${PORT}`);
  });
});