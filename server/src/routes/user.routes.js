const express = require('express');
const router = express.Router();
const ApiResponse = require('../utils/apiResponse');

router.get('/profile', (req, res) => {
  return ApiResponse.success(res, { status: 'planned', day: 'Day 03 Master Profile' }, 'User profile endpoint registered placeholder');
});

module.exports = router;
