import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Search, User, Calendar, FileText } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';

interface Patient {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  allergies: string[];
  medicalHistory: string[];
}

interface PatientAppointment {
  _id: string;
  date: string;
  time: string;
  reason: string;
  status: string;
  notes?: string;
  diagnosis?: string;
  prescription?: string;
}

const PatientRecords: React.FC = () => {
  const { token } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientAppointments, setPatientAppointments] = useState<PatientAppointment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/doctors/patients?search=${searchTerm}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setPatients(data.patients || []);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPatientDetails = async (patientId: string) => {
    try {
      const response = await fetch(`http://localhost:3001/api/doctors/patients/${patientId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setSelectedPatient(data.patient);
      setPatientAppointments(data.appointments || []);
    } catch (error) {
      console.error('Error fetching patient details:', error);
    }
  };

  const handleSearch = () => {
    fetchPatients();
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Patient Records</h1>
          <p className="text-gray-600">Search and view patient information</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <Search className="h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Patients List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Patients</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {patients.map((patient) => (
                  <div
                    key={patient._id}
                    onClick={() => fetchPatientDetails(patient._id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedPatient?._id === patient._id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <User className="h-8 w-8 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {patient.firstName} {patient.lastName}
                        </p>
                        <p className="text-sm text-gray-600">{patient.email}</p>
                        <p className="text-sm text-gray-600">{patient.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {patients.length === 0 && (
                <p className="text-gray-500 text-center py-8">No patients found</p>
              )}
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Patient Details</h2>
            </div>
            <div className="p-6">
              {selectedPatient ? (
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-600">Name:</span>
                        <p>{selectedPatient.firstName} {selectedPatient.lastName}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Age:</span>
                        <p>{calculateAge(selectedPatient.dateOfBirth)} years</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Gender:</span>
                        <p className="capitalize">{selectedPatient.gender}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Blood Type:</span>
                        <p>{selectedPatient.bloodType || 'Not specified'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Allergies */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Allergies</h3>
                    {selectedPatient.allergies && selectedPatient.allergies.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedPatient.allergies.map((allergy, index) => (
                          <span key={index} className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
                            {allergy}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No known allergies</p>
                    )}
                  </div>

                  {/* Medical History */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Medical History</h3>
                    {selectedPatient.medicalHistory && selectedPatient.medicalHistory.length > 0 ? (
                      <div className="space-y-2">
                        {selectedPatient.medicalHistory.map((condition, index) => (
                          <div key={index} className="bg-blue-50 text-blue-800 px-3 py-2 rounded text-sm">
                            {condition}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No medical history recorded</p>
                    )}
                  </div>

                  {/* Appointment History */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Appointment History</h3>
                    {patientAppointments.length > 0 ? (
                      <div className="space-y-3 max-h-48 overflow-y-auto">
                        {patientAppointments.map((appointment) => (
                          <div key={appointment._id} className="border border-gray-200 rounded p-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-sm font-medium">
                                {format(new Date(appointment.date), 'MMM dd, yyyy')} at {appointment.time}
                              </p>
                              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(appointment.status)}`}>
                                {appointment.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{appointment.reason}</p>
                            {appointment.diagnosis && (
                              <p className="text-sm text-blue-600">Diagnosis: {appointment.diagnosis}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No appointment history</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Select a patient to view their records</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );

  function getStatusColor(status: string) {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no-show': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
};

export default PatientRecords;