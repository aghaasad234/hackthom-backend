const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    device: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },

    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },

    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'Accepted', 'In Progress', 'Completed'],
      default: 'Pending'
    },

    assignedTechnician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    imageUrl: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', ComplaintSchema);

