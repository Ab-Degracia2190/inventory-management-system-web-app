import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Key, Settings, LayoutDashboard } from 'lucide-react';

// Import components
import UserProfile from './user';
import ChangePassword from './change-password';
import Passkey from './passkey';

const Profile = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'security' | 'passkeys'>('overview');
  const navigate = useNavigate();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'security', label: 'Security', icon: Settings },
    { id: 'passkeys', label: 'Passkeys', icon: Key },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg">
            <div className="px-8 py-5">
              <div className="flex items-center justify-between">
                <h1 className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white">Profile Settings</h1>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="text-xs md:text-sm cursor-pointer text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  <LayoutDashboard className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'overview' | 'security' | 'passkeys')}
                    className={`flex items-center px-1 py-4 border-b-2 font-medium text-xs ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <Icon className="size-4 md:size-5 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg">
          <div className="p-4 md:p-8">
            {activeTab === 'overview' && <UserProfile />}
            {activeTab === 'security' && <ChangePassword />}
            {activeTab === 'passkeys' && <Passkey />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;