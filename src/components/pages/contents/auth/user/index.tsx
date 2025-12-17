import { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Phone, MapPin, Building, Key } from 'lucide-react';
import { PrimaryLoader, api } from '@organizasyon/base-utilities-react';

interface UserProfile {
  id: string;
  email: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  role: string;
  employee_id?: {
    first_name: string;
    middle_name: string;
    last_name: string;
    email: string;
    position: string;
    department: string;
    contact_number: string;
    address: string;
  };
  is_active: boolean;
}

const User = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await api.get(`${import.meta.env.VITE_APP_API_USER_URL}/profile`);

        if (response.status === 200) {
          setUser(response.data.user);
        } else {
          setError('Failed to fetch profile');
        }
      } catch (error) {
        console.error('Profile fetch error:', error);
        setError(error instanceof Error ? error.message : 'Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <PrimaryLoader overlay />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-500">No user data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-6">
          <UserIcon className="w-8 h-8 text-blue-500 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Profile</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <UserIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Full Name</p>
                  <p className="text-lg text-gray-700 dark:text-gray-300">{user.full_name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                  <p className="text-lg text-gray-700 dark:text-gray-300">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 text-gray-400 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Role</p>
                  <p className="text-lg text-gray-700 dark:text-gray-300 capitalize">{user.role}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  user.is_active 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  <div className="text-xs font-medium">
                    {user.is_active ? 'Active' : 'Inactive'}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Status</p>
                </div>
              </div>
            </div>
          </div>

          {/* Employee Information */}
          {user.employee_id && (
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Information</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Position</p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">{user.employee_id.position}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Department</p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">{user.employee_id.department}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Contact Number</p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">{user.employee_id.contact_number}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Address</p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">{user.employee_id.address}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default User;