const router = require('express').Router();
const Score = require('../models/Score');
const authMiddleware = require('../middleware/authMiddleware');

// Save Score
router.post('/save', authMiddleware, async (req, res) => {
  try {
    const { wpm, accuracy } = req.body;
    const newScore = new Score({
      userId: req.user.id,
      username: req.user.username,
      wpm,
      accuracy,
    });
    const savedScore = await newScore.save();
    res.status(201).json(savedScore);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Leaderboard (Top 10 High WPM)
router.get('/leaderboard', async (req, res) => {
  try {
    const topScores = await Score.find().sort({ wpm: -1 }).limit(10);
    res.json(topScores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;