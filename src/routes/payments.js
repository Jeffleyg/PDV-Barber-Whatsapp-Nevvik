const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.post('/', paymentController.createPayment.bind(paymentController));
router.post('/:id/process', paymentController.processPayment.bind(paymentController));
router.get('/:id', paymentController.getPaymentById.bind(paymentController));
router.get('/:id/receipt', paymentController.generateReceipt.bind(paymentController));

module.exports = router;
