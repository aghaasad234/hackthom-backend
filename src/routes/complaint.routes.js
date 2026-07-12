const express = require('express');

const Complaint = require('../models/Complaint.model');
const Device = require('../models/Device.model');
const { authRequired } = require('../middleware/auth.middleware');

const router = express.Router();

// User creates complaint
router.post('/', authRequired, async (req, res) => {
  const { deviceId, title, description, imageUrl } = req.body;

  const device = await Device.findOne({ deviceId });
  if (!device) return res.status(404).json({ message: 'Device not found' });

  const complaint = await Complaint.create({
    user: req.user.userId,
    device: device._id,
    title,
    description,
    imageUrl
  });

  return res.status(201).json({ complaint });
});

// User sees own complaints
router.get('/mine', authRequired, async (req, res) => {
  const complaints = await Complaint.find({ user: req.user.userId })
    .populate('device')
    .populate('assignedTechnician')
    .sort({ createdAt: -1 });

  return res.json({ complaints });
});

module.exports = router;

