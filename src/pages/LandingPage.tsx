import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Heart, Shield, Clock } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">HealthCare+</h1>
            </div>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Smart Hospital Management
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Experience the future of healthcare with our comprehensive digital platform. 
            Streamlined appointments, intelligent health assistance, and seamless care coordination.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link
              to="/login?role=patient"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-blue-200 group"
            >
              <Heart className="h-12 w-12 text-green-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Patient Portal</h3>
              <p className="text-gray-600">
                Book appointments, manage medications, and access AI health assistance
              </p>
            </Link>
            
            <Link
              to="/login?role=doctor"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-blue-200 group"
            >
              <Stethoscope className="h-12 w-12 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Doctor Portal</h3>
              <p className="text-gray-600">
                Manage patients, appointments, and utilize AI diagnostic tools
              </p>
            </Link>
            
            <Link
              to="/login?role=admin"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-blue-200 group"
            >
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Admin Portal</h3>
              <p className="text-gray-600">
                Oversee hospital operations, manage users, and system settings
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h3>
            <p className="text-lg text-gray-600">Comprehensive healthcare solutions for the digital age</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">24/7 Availability</h4>
              <p className="text-gray-600">Round-the-clock access to healthcare services and emergency support</p>
            </div>
            
            <div className="text-center">
              <Heart className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Personalized Care</h4>
              <p className="text-gray-600">Tailored treatment plans and medication management for every patient</p>
            </div>
            
            <div className="text-center">
              <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Secure & Private</h4>
              <p className="text-gray-600">Advanced security measures to protect your health information</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Stethoscope className="h-6 w-6" />
            <span className="text-lg font-semibold">HealthCare+</span>
          </div>
          <p className="text-gray-400">© 2025 HealthCare+. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;