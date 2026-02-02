// test-connection.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Simple test endpoint that always works
app.post('/api/chatbot/chat', (req, res) => {
  console.log('✅ Test endpoint called with:', req.body);
  
  const responses = [
    "This is test response 1 - backend is connected!",
    "This is test response 2 - server is working!",
    "This is test response 3 - connection successful!"
  ];
  
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  res.json({
    answer: randomResponse,
    type: 'test',
    confidence: 1.0,
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Test server is running',
    server: 'TEST SERVER'
  });
});

app.listen(PORT, () => {
  console.log(`🧪 TEST Server running on http://localhost:${PORT}`);
  console.log(`💬 Test endpoint: POST http://localhost:${PORT}/api/chatbot/chat`);
});