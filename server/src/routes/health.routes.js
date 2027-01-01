const express = require('express');
const router = express.Router();
const ApiResponse = require('../utils/apiResponse');
const env = require('../config/environment');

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

module.exports = router;
