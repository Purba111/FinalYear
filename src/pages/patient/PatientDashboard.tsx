import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Calendar, Pill, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';

interface Appointment {
  _id: string;
  doctorId: {
    firstName: string;
    lastName: string;
    specialization: string;
  };
  date: string;
  time: string;
  reason: string;
  status: string;
}

interface MedicationReminder {
  _id: string;
  medicationName: string;
  dosage: string;
  times: string[];
  instructions: string;
}

const PatientDashboard: React.FC = () => {
  const { token } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medications, setMedications] = useState<MedicationReminder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [appointmentsRes, medicationsRes] = await Promise.all([
        fetch('http://localhost:3001/api/appointments', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('http://localhost:3001/api/patients/medications', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const appointmentsData = await appointmentsRes.json();
      const medicationsData = await medicationsRes.json();

      setAppointments(appointmentsData.appointments || []);
      setMedications(medicationsData.reminders || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'scheduled' && new Date(apt.date) >= new Date())
    .slice(0, 3);

  const todaysMedications = medications.filter(med => {
    const now = new Date();
    const currentTime = format(now, 'HH:mm');
    return med.times.some(time => time >= currentTime);
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome to your health portal</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Appointments</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingAppointments.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Pill className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Medications</p>
                <p className="text-2xl font-bold text-gray-900">{medications.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Today's Medications</p>
                <p className="text-2xl font-bold text-gray-900">{todaysMedications.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">
                        Dr. {appointment.doctorId.firstName} {appointment.doctorId.lastName}
                      </p>
                      <p className="text-sm text-gray-600">{appointment.doctorId.specialization}</p>
                      <p className="text-sm text-gray-600">{appointment.reason}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        {format(new Date(appointment.date), 'MMM dd, yyyy')}
                      </p>
                      <p className="text-sm text-gray-600">{appointment.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No upcoming appointments</p>
            )}
          </div>
        </div>

        {/* Today's Medications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Today's Medications</h2>
          </div>
          <div className="p-6">
            {todaysMedications.length > 0 ? (
              <div className="space-y-4">
                {todaysMedications.map((medication) => (
                  <div key={medication._id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div>
                      <p className="font-medium text-gray-900">{medication.medicationName}</p>
                      <p className="text-sm text-gray-600">{medication.dosage}</p>
                      <p className="text-sm text-gray-600">{medication.instructions}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-blue-600" />
                      <div className="text-right">
                        {medication.times.map((time, index) => (
                          <p key={index} className="text-sm text-blue-700 font-medium">{time}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No medications scheduled for today</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PatientDashboard;