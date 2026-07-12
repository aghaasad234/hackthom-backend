const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema(
  {
    deviceName: { type: String, required: true, trim: true },
    deviceId: { type: String, required: true, unique: true, trim: true },
    qrCode: { type: String },
    location: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Device', DeviceSchema);

