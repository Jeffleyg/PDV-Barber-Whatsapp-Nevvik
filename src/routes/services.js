const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');

router.post('/', serviceController.createService.bind(serviceController));
router.get('/', serviceController.getAllServices.bind(serviceController));
router.get('/:id', serviceController.getServiceById.bind(serviceController));
router.put('/:id', serviceController.updateService.bind(serviceController));
router.delete('/:id', serviceController.deleteService.bind(serviceController));

module.exports = router;
