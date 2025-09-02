const express = require('express');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Get doctor's appointments
router.get('/appointments', authenticateToken, authorizeRoles('doctor'), async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.user._id })
      .populate('patientId', 'firstName lastName email phone')
      .sort({ date: 1, time: 1 });
    
    res.json({ appointments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update appointment status
router.put('/appointments/:id', authenticateToken, authorizeRoles('doctor'), async (req, res) => {
  try {
    const { status, notes, diagnosis, prescription } = req.body;
    
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, doctorId: req.user._id },
      { status, notes, diagnosis, prescription },
      { new: true, runValidators: true }
    ).populate('patientId', 'firstName lastName email');
    
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    res.json({ message: 'Appointment updated', appointment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get patient records
router.get('/patients', authenticateToken, authorizeRoles('doctor'), async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    
    if (search) {
      query = {
        role: 'patient',
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    } else {
      query = { role: 'patient' };
    }
    
    const patients = await User.find(query).select('-password');
    res.json({ patients });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get specific patient details
router.get('/patients/:id', authenticateToken, authorizeRoles('doctor'), async (req, res) => {
  try {
    const patient = await User.findOne({ 
      _id: req.params.id, 
      role: 'patient' 
    }).select('-password');
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    
    // Get patient's appointment history with this doctor
    const appointments = await Appointment.find({
      patientId: req.params.id,
      doctorId: req.user._id
    }).sort({ date: -1 });
    
    res.json({ patient, appointments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Diagnosis tool (placeholder)
router.post('/diagnosis', authenticateToken, authorizeRoles('doctor'), async (req, res) => {
  try {
    const { symptoms, patientAge, patientGender } = req.body;
    
    // Placeholder AI diagnosis (in real app, this would call an AI service)
    const mockDiagnosis = {
      primaryDiagnosis: 'Common Cold',
      confidence: 0.75,
      recommendations: [
        'Rest and stay hydrated',
        'Take over-the-counter pain relievers if needed',
        'Monitor symptoms for 7-10 days'
      ],
      followUp: 'Schedule follow-up if symptoms worsen or persist beyond 10 days'
    };
    
    res.json({ diagnosis: mockDiagnosis, symptoms, timestamp: new Date() });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;