// server.js
import express from 'express';
import cors from 'cors';
import chatbotRoutes from './routes/chatbot.js';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`📍 ${new Date().toLocaleTimeString()} - ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 Body:', req.body);
  }
  next();
});

// Routes
app.use('/api/chatbot', chatbotRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'HYK Steel Chatbot API is running',
    server: 'MAIN SERVER',
    timestamp: new Date().toISOString()
  });
});

// Simple test endpoint
app.post('/api/test', (req, res) => {
  console.log('✅ Test endpoint hit with:', req.body);
  res.json({ 
    message: 'MAIN SERVER: This is the real chatbot server!',
    received: req.body,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n✨ ======================================');
  console.log('🚀 HYK STEEL CHATBOT SERVER STARTED');
  console.log('✨ ======================================');
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('📋 Endpoints:');
  console.log(`   ✅ Health:  http://localhost:${PORT}/health`);
  console.log(`   💬 Chat:    http://localhost:${PORT}/api/chatbot/chat`);
  console.log(`   🧪 Test:    http://localhost:${PORT}/api/test`);
  console.log('✨ ======================================\n');
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
});