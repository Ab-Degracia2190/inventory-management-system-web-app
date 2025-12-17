import { useState, useEffect } from 'react';
import { User, Mail, Briefcase, Phone, MapPin, Building } from 'lucide-react';
import { PrimaryLoader, api } from '@organizasyon/base-utilities-react';

interface UserProfile {
  id: string;
  email: string;
  first_name: string;
  middle_name: string;
  last_name: string;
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

const Profile = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(`${import.meta.env.VITE_APP_API_USER_URL}/profile`);

        if (response.status !== 200) {
          throw new Error('Failed to fetch profile');
        }

        setUser(response.data.user);
      } catch (error) {
        console.error('Profile fetch error:', error);
        setError(error instanceof Error ? error.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <PrimaryLoader overlay />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || 'Failed to load profile'}</p>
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

  return (
    <div className="w-full">
      <div className="flex items-center mb-4">
        <User className="size-4 md:size-5 text-blue-500 mr-3" />
        <h1 className="text-sm md:text-xl font-bold text-gray-900 dark:text-white">Profile</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Information */}
        <div className="space-y-4">
          <h2 className="text-xs md:text-lg font-semibold text-gray-900 dark:text-white mb-4">User Information</h2>
          
          <div className="flex items-center space-x-3">
            <User className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Full Name</p>
              <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.first_name} {user.last_name}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Mail className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Role</p>
              <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal capitalize">{user.role}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
              <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal capitalize">
                {user.is_active ? 'Active' : 'Inactive'}
              </p>
            </div>
          </div>
        </div>

        {/* Employee Information (if available) */}
        {user.employee_id && (
          <div className="space-y-4">
            <h2 className="text-xs md:text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Information</h2>
            
            <div className="flex items-center space-x-3">
              <Building className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Position</p>
                <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.employee_id.position}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Building className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Department</p>
                <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.employee_id.department}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Contact Number</p>
                <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.employee_id.contact_number}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Address</p>
                <p className="text-[10px] md:text-xs text-gray-900 dark:text-white break-normal">{user.employee_id.address}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;