const express = require('express');
const User = require('../models/User');
const MedicationReminder = require('../models/MedicationReminder');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get patient profile
router.get('/profile', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update patient profile
router.put('/profile', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    const { firstName, lastName, phone, emergencyContact, bloodType, allergies } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { firstName, lastName, phone, emergencyContact, bloodType, allergies },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get medication reminders
router.get('/medications', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    const reminders = await MedicationReminder.find({ 
      patientId: req.user._id,
      isActive: true 
    }).sort({ createdAt: -1 });
    
    res.json({ reminders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create medication reminder
router.post('/medications', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    const reminderData = {
      ...req.body,
      patientId: req.user._id
    };
    
    const reminder = new MedicationReminder(reminderData);
    await reminder.save();
    
    res.status(201).json({ message: 'Medication reminder created', reminder });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update medication reminder
router.put('/medications/:id', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    const reminder = await MedicationReminder.findOneAndUpdate(
      { _id: req.params.id, patientId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!reminder) {
      return res.status(404).json({ message: 'Medication reminder not found' });
    }
    
    res.json({ message: 'Medication reminder updated', reminder });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete medication reminder
router.delete('/medications/:id', authenticateToken, authorizeRoles('patient'), async (req, res) => {
  try {
    const reminder = await MedicationReminder.findOneAndUpdate(
      { _id: req.params.id, patientId: req.user._id },
      { isActive: false },
      { new: true }
    );
    
    if (!reminder) {
      return res.status(404).json({ message: 'Medication reminder not found' });
    }
    
    res.json({ message: 'Medication reminder deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;