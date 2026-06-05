const serviceService = require('../services/serviceService');

class ServiceController {
  async createService(req, res) {
    try {
      const service = await serviceService.createService(req.body);
      res.status(201).json(service);
    } catch (error) {
      console.error('Error creating service:', error);
      res.status(500).json({ error: 'Failed to create service' });
    }
  }

  async getAllServices(req, res) {
    try {
      const services = await serviceService.getAllServices();
      res.json(services);
    } catch (error) {
      console.error('Error fetching services:', error);
      res.status(500).json({ error: 'Failed to fetch services' });
    }
  }

  async getServiceById(req, res) {
    try {
      const service = await serviceService.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ error: 'Service not found' });
      }
      res.json(service);
    } catch (error) {
      console.error('Error fetching service:', error);
      res.status(500).json({ error: 'Failed to fetch service' });
    }
  }

  async updateService(req, res) {
    try {
      const service = await serviceService.updateService(req.params.id, req.body);
      res.json(service);
    } catch (error) {
      console.error('Error updating service:', error);
      res.status(500).json({ error: 'Failed to update service' });
    }
  }

  async deleteService(req, res) {
    try {
      const result = await serviceService.deleteService(req.params.id);
      if (!result.deleted) {
        return res.status(404).json({ error: 'Service not found' });
      }
      res.json({ message: 'Service deleted successfully' });
    } catch (error) {
      console.error('Error deleting service:', error);
      res.status(500).json({ error: 'Failed to delete service' });
    }
  }
}

module.exports = new ServiceController();
