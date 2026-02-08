const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import routes
const servicesRouter = require('./routes/services');
const appointmentsRouter = require('./routes/appointments');
const paymentsRouter = require('./routes/payments');

// Import services
const whatsappService = require('./services/whatsappService');

// Initialize database
require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/services', servicesRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/payments', paymentsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    whatsapp: whatsappService.isReady ? 'connected' : 'disconnected' 
  });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}`);
  
  // Initialize WhatsApp bot (with error handling)
  console.log('Inicializando WhatsApp Bot...');
  try {
    whatsappService.initialize();
  } catch (error) {
    console.error('Erro ao inicializar WhatsApp:', error.message);
    console.log('O servidor continuará funcionando sem WhatsApp. A interface web está disponível.');
  }
});

// Handle uncaught exceptions to keep server running
process.on('uncaughtException', (error) => {
  console.error('Erro não tratado:', error.message);
  if (error.message.includes('ERR_NAME_NOT_RESOLVED') || error.message.includes('whatsapp')) {
    console.log('WhatsApp não disponível. O servidor continua funcionando normalmente.');
  }
});

module.exports = app;
