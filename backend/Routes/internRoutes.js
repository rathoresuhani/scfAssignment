const express = require('express');
const router = express.Router();
const {
  getInternData,
  getLeaderboardData,
} = require('../controller/internController');

router.get('/', getInternData);
router.get('/leaderboard', getLeaderboardData);

module.exports = router;