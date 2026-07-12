const express = require('express');

const Complaint = require('../models/Complaint.model');
const { authRequired, requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/assigned', authRequired, requireRole('technician'), async (req, res) => {
  const complaints = await Complaint.find({ assignedTechnician: req.user.userId })
    .populate('device', 'deviceName deviceId location')
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  return res.json({ complaints });
});

router.patch('/complaints/:id/accept', authRequired, requireRole('technician'), async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

  if (String(complaint.assignedTechnician) !== String(req.user.userId)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  complaint.status = 'Accepted';
  await complaint.save();

  return res.json({ complaint });
});

router.patch('/complaints/:id/start', authRequired, requireRole('technician'), async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

  if (String(complaint.assignedTechnician) !== String(req.user.userId)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  complaint.status = 'In Progress';
  await complaint.save();

  return res.json({ complaint });
});


router.patch('/complaints/:id/complete', authRequired, requireRole('technician'), async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

  if (String(complaint.assignedTechnician) !== String(req.user.userId)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  complaint.status = 'Completed';
  await complaint.save();

  return res.json({ complaint });
});

module.exports = router;

