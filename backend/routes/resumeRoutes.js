const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');


router.post('/check-score', resumeController.checkScore);

module.exports = router;
