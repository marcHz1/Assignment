const express = require('express');

const quotesController = require('../controllers/quotes.js');

const router = express.Router();

router.get('/quotes', quotesController.getQuotes);

router.get('/average', quotesController.getAverage);

router.get('/slippage', quotesController.getSlippage);

module.exports = router;