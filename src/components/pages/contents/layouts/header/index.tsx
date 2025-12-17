import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle, useClickOutside, api, clearTokens } from '@organizasyon/base-utilities-react';
import { Bell, User, ChevronDown, LogOut, Menu, X } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

const NotificationModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  
  useClickOutside(modalRef, onClose, isOpen);

  if (!isOpen) return null;

  const notifications = [
    { text: 'New inventory item added', time: '2 minutes ago' },
    { text: 'Low stock alert for Product X', time: '1 hour ago' },
    { text: 'Monthly report generated', time: '1 day ago' },
    { text: 'User John Doe registered', time: '3 hours ago' },
    { text: 'Database backup completed', time: '1 day ago' },
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/20 z-[9999] flex justify-center items-center p-4"
    >
      <div 
        ref={modalRef}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">🔔 Notifications</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {notifications.map((notif, index) => (
            <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md transition-shadow hover:shadow-md">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{notif.text}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.time}</p>
            </div>
          ))}
          {notifications.length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 py-6">No new notifications.</p>
          )}
        </div>
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-center">
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
            View All Notifications
          </button>
        </div>
      </div>
    </div>
  );
};

const Header = ({ onMenuClick, showMenuButton = false }: HeaderProps) => {
  const navigate = useNavigate();
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  
  useClickOutside(profileRef, () => setProfileOpen(false), profileOpen);

  const handleLogout = async () => {
    try {
      // Call logout API endpoint
      await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/logout`);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear authentication tokens/data
      clearTokens();
      localStorage.removeItem('user');
      sessionStorage.clear();
      
      // Redirect to login page
      navigate('/');
    }
  };

  const handleProfileClick = () => {
    setProfileOpen(false);
    navigate('/profile');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            {/* Hamburger Menu Button - Only on Mobile */}
            {showMenuButton && (
              <button
                onClick={onMenuClick}
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 md:hidden"
              >
                <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </button>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            {/* Notifications Modal Trigger Button */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotificationsModalOpen(true);
                  setProfileOpen(false);
                }}
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 relative"
              >
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </button>
            </div>
            
            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setIsNotificationsModalOpen(false);
                }}
                className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              </button>
              {profileOpen && (
                <div ref={profileRef} className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50">
                  <div className="p-2">
                    <button 
                      onClick={handleProfileClick}
                      className="flex items-center w-full px-2 py-3 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                    >
                      <User className="w-4 h-4 mr-3" />
                      Profile
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="flex items-center w-full px-2 py-3 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Notification Modal */}
      <NotificationModal 
        isOpen={isNotificationsModalOpen} 
        onClose={() => setIsNotificationsModalOpen(false)} 
      />
    </header>
  );
};

export default Header;