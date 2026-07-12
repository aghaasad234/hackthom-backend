const express = require('express');

const Device = require('../models/Device.model');
const { authRequired, requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', authRequired, requireRole('admin', 'technician', 'user'), async (req, res) => {
  const devices = await Device.find().sort({ createdAt: -1 });
  return res.json({ devices });
});

router.post('/', authRequired, requireRole('admin'), async (req, res) => {
  const { deviceName, deviceId, location, qrCode } = req.body;
  const device = await Device.create({ deviceName, deviceId, location, qrCode });
  return res.status(201).json({ device });
});

router.patch('/:id', authRequired, requireRole('admin'), async (req, res) => {
  const updated = await Device.findByIdAndUpdate(req.params.id, req.body, { new: true });
  return res.json({ device: updated });
});

router.delete('/:id', authRequired, requireRole('admin'), async (req, res) => {
  await Device.findByIdAndDelete(req.params.id);
  return res.json({ message: 'Deleted' });
});

router.get('/by-device-id/:deviceId', async (req, res) => {
  const device = await Device.findOne({ deviceId: req.params.deviceId });
  if (!device) return res.status(404).json({ message: 'Device not found' });
  return res.json({ device });
});

module.exports = router;

