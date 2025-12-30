const express = require('express');
const router = express.Router();

// @route   GET api/projects
// @desc    Get all projects
// @access  Public
router.get('/', (req, res) => {
  res.send('Project route');
});

module.exports = router;
