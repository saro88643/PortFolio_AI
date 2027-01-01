const express = require('express');
const router = express.Router();
const ApiResponse = require('../utils/apiResponse');

router.get('/', (req, res) => {
  return ApiResponse.success(res, { status: 'planned', day: 'Day 04 Portfolio Manager' }, 'Portfolios list endpoint registered placeholder');
});

module.exports = router;
