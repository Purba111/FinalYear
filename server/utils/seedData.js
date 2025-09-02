const User = require('../models/User');
const Appointment = require('../models/Appointment');
const MedicationReminder = require('../models/MedicationReminder');

const seedDatabase = async () => {
  try {
    // Check if data already exists
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      console.log('Database already seeded');
      return;
    }

    // Create dummy patients
    const patients = [
      {
        email: 'john.doe@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        phone: '+1234567890',
        dateOfBirth: new Date('1985-06-15'),
        gender: 'male',
        role: 'patient',
        emergencyContact: '+1987654321',
        bloodType: 'A+',
        allergies: ['Peanuts', 'Shellfish'],
        medicalHistory: ['Hypertension', 'Diabetes Type 2']
      },
      {
        email: 'jane.smith@example.com',
        password: 'password123',
        firstName: 'Jane',
        lastName: 'Smith',
        phone: '+1234567891',
        dateOfBirth: new Date('1990-03-20'),
        gender: 'female',
        role: 'patient',
        emergencyContact: '+1987654322',
        bloodType: 'B-',
        allergies: ['Latex'],
        medicalHistory: ['Asthma']
      }
    ];

    // Create dummy doctors
    const doctors = [
      {
        email: 'dr.wilson@hospital.com',
        password: 'doctor123',
        firstName: 'Dr. Sarah',
        lastName: 'Wilson',
        phone: '+1234567892',
        role: 'doctor',
        specialization: 'Cardiology',
        licenseNumber: 'MD12345',
        experience: 8,
        availability: [
          { day: 'Monday', startTime: '09:00', endTime: '17:00' },
          { day: 'Tuesday', startTime: '09:00', endTime: '17:00' },
          { day: 'Wednesday', startTime: '09:00', endTime: '17:00' },
          { day: 'Thursday', startTime: '09:00', endTime: '17:00' },
          { day: 'Friday', startTime: '09:00', endTime: '15:00' }
        ]
      },
      {
        email: 'dr.martinez@hospital.com',
        password: 'doctor123',
        firstName: 'Dr. Carlos',
        lastName: 'Martinez',
        phone: '+1234567893',
        role: 'doctor',
        specialization: 'General Medicine',
        licenseNumber: 'MD12346',
        experience: 12,
        availability: [
          { day: 'Monday', startTime: '08:00', endTime: '16:00' },
          { day: 'Tuesday', startTime: '08:00', endTime: '16:00' },
          { day: 'Wednesday', startTime: '08:00', endTime: '16:00' },
          { day: 'Thursday', startTime: '08:00', endTime: '16:00' },
          { day: 'Friday', startTime: '08:00', endTime: '14:00' }
        ]
      }
    ];

    // Create admin
    const admin = {
      email: 'admin@hospital.com',
      password: 'admin123',
      firstName: 'Hospital',
      lastName: 'Administrator',
      phone: '+1234567894',
      role: 'admin',
      department: 'Administration',
      accessLevel: 'full'
    };

    // Insert users
    const createdPatients = await User.insertMany(patients);
    const createdDoctors = await User.insertMany(doctors);
    await User.create(admin);

    // Create sample appointments
    const sampleAppointments = [
      {
        patientId: createdPatients[0]._id,
        doctorId: createdDoctors[0]._id,
        date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        time: '10:00',
        reason: 'Routine Checkup',
        status: 'scheduled'
      },
      {
        patientId: createdPatients[1]._id,
        doctorId: createdDoctors[1]._id,
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
        time: '14:00',
        reason: 'Follow-up visit',
        status: 'scheduled'
      }
    ];

    await Appointment.insertMany(sampleAppointments);

    // Create sample medication reminders
    const sampleReminders = [
      {
        patientId: createdPatients[0]._id,
        medicationName: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        times: ['08:00', '20:00'],
        instructions: 'Take with food'
      }
    ];

    await MedicationReminder.insertMany(sampleReminders);

    console.log('Database seeded successfully with dummy data');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = { seedDatabase };