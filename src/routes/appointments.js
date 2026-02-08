const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

router.post('/', appointmentController.createAppointment.bind(appointmentController));
router.get('/', appointmentController.getAllAppointments.bind(appointmentController));
router.get('/:id', appointmentController.getAppointmentById.bind(appointmentController));
router.put('/:id/status', appointmentController.updateAppointmentStatus.bind(appointmentController));
router.get('/phone/:phone', appointmentController.getAppointmentsByPhone.bind(appointmentController));

module.exports = router;
