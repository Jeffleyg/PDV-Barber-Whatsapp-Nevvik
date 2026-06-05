const db = require('../models/database');
const { v4: uuidv4 } = require('uuid');

class ServiceService {
  // Create a new service
  createService(serviceData) {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      const { name, description, price, duration } = serviceData;

      db.run(
        'INSERT INTO services (id, name, description, price, duration) VALUES (?, ?, ?, ?, ?)',
        [id, name, description, price, duration],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, ...serviceData });
          }
        }
      );
    });
  }

  // Get all services
  getAllServices() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM services ORDER BY name', [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // Get service by ID
  getServiceById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM services WHERE id = ?', [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  // Update service
  updateService(id, serviceData) {
    return new Promise((resolve, reject) => {
      const { name, description, price, duration } = serviceData;
      
      db.run(
        'UPDATE services SET name = ?, description = ?, price = ?, duration = ? WHERE id = ?',
        [name, description, price, duration, id],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id, ...serviceData });
          }
        }
      );
    });
  }

  // Delete service
  deleteService(id) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM services WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ deleted: this.changes > 0 });
        }
      });
    });
  }
}

module.exports = new ServiceService();
