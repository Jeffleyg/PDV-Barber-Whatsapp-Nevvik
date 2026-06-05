const db = require('../models/database');
const { v4: uuidv4 } = require('uuid');

class AppointmentService {
  // Create a new appointment
  createAppointment(appointmentData) {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      const { client_name, client_phone, service_id, appointment_date } = appointmentData;

      db.run(
        'INSERT INTO appointments (id, client_name, client_phone, service_id, appointment_date) VALUES (?, ?, ?, ?, ?)',
        [id, client_name, client_phone, service_id, appointment_date],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, ...appointmentData, status: 'pending' });
          }
        }
      );
    });
  }

  // Get all appointments
  getAllAppointments() {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT a.*, s.name as service_name, s.price, s.duration 
         FROM appointments a 
         JOIN services s ON a.service_id = s.id 
         ORDER BY a.appointment_date DESC`,
        [],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      );
    });
  }

  // Get appointment by ID
  getAppointmentById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT a.*, s.name as service_name, s.price, s.duration 
         FROM appointments a 
         JOIN services s ON a.service_id = s.id 
         WHERE a.id = ?`,
        [id],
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

  // Update appointment status
  updateAppointmentStatus(id, status) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE appointments SET status = ? WHERE id = ?',
        [status, id],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, status });
          }
        }
      );
    });
  }

  // Get appointments by phone
  getAppointmentsByPhone(phone) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT a.*, s.name as service_name, s.price, s.duration 
         FROM appointments a 
         JOIN services s ON a.service_id = s.id 
         WHERE a.client_phone = ? 
         ORDER BY a.appointment_date DESC`,
        [phone],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      );
    });
  }
}

module.exports = new AppointmentService();
