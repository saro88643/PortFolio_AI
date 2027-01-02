const express = require('express');
const router = express.Router();
const ApiResponse = require('../utils/apiResponse');
const { checkDatabaseReadiness } = require('../config/database');
const env = require('../config/environment');

// Health Check Endpoint (Verifies express process uptime)
router.get('/', (req, res) => {
  return ApiResponse.success(
    res,
    {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: env.NODE_ENV,
    },
    'ProFolio AI Backend System Operating Normally'
  );
});

// Readiness Endpoint (Verifies MongoDB database connectivity)
router.get('/ready', (req, res) => {
  const dbStatus = checkDatabaseReadiness();

  if (dbStatus.isReady) {
    return res.status(200).json({
      success: true,
      message: 'Database connection successful',
      database: dbStatus.state,
      databaseName: dbStatus.databaseName,
    });
  }

  return res.status(503).json({
    success: false,
    message: 'Database connection unavailable',
    database: dbStatus.state,
  });
});

module.exports = router;
