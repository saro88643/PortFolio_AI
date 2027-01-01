const express = require('express');
const router = express.Router();
const ApiResponse = require('../utils/apiResponse');

router.post('/register', (req, res) => {
  return ApiResponse.success(res, { status: 'planned', day: 'Day 02 Authentication' }, 'Auth register endpoint registered placeholder');
});

router.post('/login', (req, res) => {
  return ApiResponse.success(res, { status: 'planned', day: 'Day 02 Authentication' }, 'Auth login endpoint registered placeholder');
});

router.get('/me', (req, res) => {
  return ApiResponse.success(res, { status: 'planned', day: 'Day 02 Authentication' }, 'Auth me endpoint registered placeholder');
});

module.exports = router;
