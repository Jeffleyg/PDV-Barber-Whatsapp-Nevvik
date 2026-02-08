const db = require('../models/database');
const { v4: uuidv4 } = require('uuid');

class PaymentService {
  // Create a new payment
  createPayment(paymentData) {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      const { appointment_id, amount, payment_method } = paymentData;

      db.run(
        'INSERT INTO payments (id, appointment_id, amount, payment_method, status) VALUES (?, ?, ?, ?, ?)',
        [id, appointment_id, amount, payment_method, 'pending'],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, ...paymentData, status: 'pending' });
          }
        }
      );
    });
  }

  // Process payment
  processPayment(id) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE payments SET status = ?, paid_at = CURRENT_TIMESTAMP WHERE id = ?',
        ['completed', id],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, status: 'completed' });
          }
        }
      );
    });
  }

  // Get payment by ID
  getPaymentById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM payments WHERE id = ?', [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  // Get payment by appointment ID
  getPaymentByAppointmentId(appointmentId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM payments WHERE appointment_id = ?',
        [appointmentId],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        }
      );
    });
  }

  // Generate payment receipt
  generateReceipt(paymentId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT p.*, a.client_name, a.client_phone, s.name as service_name, s.price
         FROM payments p
         JOIN appointments a ON p.appointment_id = a.id
         JOIN services s ON a.service_id = s.id
         WHERE p.id = ?`,
        [paymentId],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            if (row) {
              const receipt = {
                receipt_id: row.id,
                client_name: row.client_name,
                client_phone: row.client_phone,
                service_name: row.service_name,
                amount: row.amount,
                payment_method: row.payment_method,
                status: row.status,
                paid_at: row.paid_at,
                receipt_text: this.formatReceipt(row)
              };
              resolve(receipt);
            } else {
              resolve(null);
            }
          }
        }
      );
    });
  }

  // Format receipt text
  formatReceipt(data) {
    return `
━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPROVANTE DE PAGAMENTO
━━━━━━━━━━━━━━━━━━━━━━━━━━

Cliente: ${data.client_name}
Telefone: ${data.client_phone}

Serviço: ${data.service_name}
Valor: R$ ${parseFloat(data.amount).toFixed(2)}

Forma de Pagamento: ${data.payment_method}
Status: ${data.status === 'completed' ? 'PAGO' : 'PENDENTE'}
Data: ${data.paid_at || 'N/A'}

ID do Pagamento: ${data.id}

━━━━━━━━━━━━━━━━━━━━━━━━━━
Obrigado pela preferência!
━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
  }
}

module.exports = new PaymentService();
