const express = require('express');
const multer = require('multer');
const { analyzeFile } = require('../controllers/analyzerController');

const router = express.Router();

// Multer config
const upload = multer({ dest: 'src/uploads/' });

router.post('/upload', upload.single('statement'), analyzeFile);

module.exports = router;
