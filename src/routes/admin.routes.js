const express = require('express');

const User = require('../models/User.model');
const Complaint = require('../models/Complaint.model');

const { authRequired, requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/complaints', authRequired, requireRole('admin'), async (req, res) => {
  const { status, q } = req.query;

  const filter = {};
  if (status) filter.status = status;

  // simple text search across title/description (can be enhanced)
  if (q) filter.$or = [{ title: { $regex: q, $options: 'i' } }, { description: { $regex: q, $options: 'i' } }];

  const complaints = await Complaint.find(filter)
    .populate('user', 'name email role')
    .populate('device', 'deviceName deviceId location')
    .populate('assignedTechnician', 'name email role')
    .sort({ createdAt: -1 });

  return res.json({ complaints });
});

router.get('/stats', authRequired, requireRole('admin'), async (req, res) => {
  const total = await Complaint.countDocuments({});
  const pending = await Complaint.countDocuments({ status: 'Pending' });
  const assigned = await Complaint.countDocuments({ status: 'Assigned' });
  const completed = await Complaint.countDocuments({ status: 'Completed' });

  return res.json({ total, pending, assigned, completed });
});

router.patch('/complaints/:id/assign', authRequired, requireRole('admin'), async (req, res) => {
  const { technicianUserId } = req.body;

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

  const technician = await User.findOne({ _id: technicianUserId, role: 'technician' });
  if (!technician) return res.status(400).json({ message: 'Invalid technician' });

  complaint.assignedTechnician = technician._id;
  complaint.status = 'Assigned';
  await complaint.save();

  return res.json({ complaint });
});

// Manage technicians/users (basic)
router.get('/users', authRequired, requireRole('admin'), async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  return res.json({ users });
});

module.exports = router;

