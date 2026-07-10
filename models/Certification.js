const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseName: { type: String, required: true },
  platform: { type: String, required: true },
  completionStatus: { type: Boolean, default: false },
  certificateLink: String,
  completedAt: Date
});

module.exports = mongoose.model('Certification', certificationSchema);