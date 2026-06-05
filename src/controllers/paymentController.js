const paymentService = require('../services/paymentService');

class PaymentController {
  async createPayment(req, res) {
    try {
      const payment = await paymentService.createPayment(req.body);
      res.status(201).json(payment);
    } catch (error) {
      console.error('Error creating payment:', error);
      res.status(500).json({ error: 'Failed to create payment' });
    }
  }

  async processPayment(req, res) {
    try {
      const payment = await paymentService.processPayment(req.params.id);
      res.json(payment);
    } catch (error) {
      console.error('Error processing payment:', error);
      res.status(500).json({ error: 'Failed to process payment' });
    }
  }

  async getPaymentById(req, res) {
    try {
      const payment = await paymentService.getPaymentById(req.params.id);
      if (!payment) {
        return res.status(404).json({ error: 'Payment not found' });
      }
      res.json(payment);
    } catch (error) {
      console.error('Error fetching payment:', error);
      res.status(500).json({ error: 'Failed to fetch payment' });
    }
  }

  async generateReceipt(req, res) {
    try {
      const receipt = await paymentService.generateReceipt(req.params.id);
      if (!receipt) {
        return res.status(404).json({ error: 'Payment not found' });
      }
      res.json(receipt);
    } catch (error) {
      console.error('Error generating receipt:', error);
      res.status(500).json({ error: 'Failed to generate receipt' });
    }
  }
}

module.exports = new PaymentController();
