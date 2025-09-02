const mongoose = require('mongoose');

const medicationReminderSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  medicationName: {
    type: String,
    required: true
  },
  dosage: String,
  frequency: String,
  startDate: Date,
  endDate: Date,
  times: [String], // Array of time strings like ["08:00", "14:00", "20:00"]
  instructions: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MedicationReminder', medicationReminderSchema);