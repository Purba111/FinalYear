import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  Calendar, 
  Pill, 
  Bot, 
  User, 
  Users, 
  Activity, 
  Stethoscope,
  Settings,
  BarChart3
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getNavItems = () => {
    switch (user?.role) {
      case 'patient':
        return [
          { path: '/patient/dashboard', icon: Home, label: 'Dashboard' },
          { path: '/patient/appointments', icon: Calendar, label: 'Appointments' },
          { path: '/patient/medications', icon: Pill, label: 'Medications' },
          { path: '/patient/ai-assistant', icon: Bot, label: 'AI Assistant' },
          { path: '/patient/profile', icon: User, label: 'Profile' },
        ];
      case 'doctor':
        return [
          { path: '/doctor/dashboard', icon: Home, label: 'Dashboard' },
          { path: '/doctor/appointments', icon: Calendar, label: 'Appointments' },
          { path: '/doctor/patients', icon: Users, label: 'Patient Records' },
          { path: '/doctor/diagnosis', icon: Activity, label: 'Diagnosis Tool' },
          { path: '/doctor/profile', icon: User, label: 'Profile' },
        ];
      case 'admin':
        return [
          { path: '/admin/dashboard', icon: Home, label: 'Dashboard' },
          { path: '/admin/users', icon: Users, label: 'User Management' },
          { path: '/admin/appointments', icon: Calendar, label: 'Appointments' },
          { path: '/admin/settings', icon: Settings, label: 'System Settings' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="bg-white w-64 shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Stethoscope className="h-8 w-8 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-800">HealthCare+</h1>
        </div>
        <p className="text-sm text-gray-600 mt-1 capitalize">{user?.role} Portal</p>
      </div>
      
      <nav className="mt-6">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
              }`}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;