import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, LayoutDashboard, Package, BarChart3, Settings, Users, Bell } from 'lucide-react';
import fleetLogo from '@/assets/images/logos/fleet-logo.jpg';
import fleetLogoWithText from '@/assets/images/logos/fleet-with-text-logo.jpg';
import { modulesService, type Module } from '@/services/modules';



interface SidebarProps {
  mobileMenuOpen?: boolean;
  onClose?: () => void;
  isCollapsed: boolean; // Managed by Layout for desktop
  toggleCollapse: () => void; // Function to toggle collapse
  isMobile: boolean; // New prop to identify true mobile open state
  onModuleClick?: () => void; // Function to open sidebar when module is clicked in collapsed mode
}

const Sidebar = ({ mobileMenuOpen = false, onClose, isCollapsed, toggleCollapse, isMobile, onModuleClick }: SidebarProps) => {
  const navigate = useNavigate();
  const isContentVisible = isMobile || !isCollapsed;
  const [modulesData, setModulesData] = useState<{ modules: Module[] }>({ modules: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await modulesService.getModules();
        setModulesData(response.data);
      } catch (error) {
        console.error('Failed to fetch modules:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  const handleLogoClick = () => {
    navigate('/');
    if (isCollapsed && !isMobile && onModuleClick) {
      onModuleClick();
    }
  }; 

  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleModuleClick = () => {
    if (isCollapsed && !isMobile && onModuleClick) {
      onModuleClick();
    }
  };

  const iconMap: { [key: string]: any } = {
    LayoutDashboard,
    Package,
    BarChart3,
    Settings,
    Users,
    Bell,
  };

  const renderModule = (module: Module, level: number = 0, index: number = 0) => {
    const Icon = module.icon ? iconMap[module.icon] : LayoutDashboard;
    const hasChildren = module.children && module.children.length > 0;
    const isOpen = openMenus[module.id];

    if (level === 0) {
      return (
        <div key={`${module.id}-${index}`}>
          {hasChildren ? (
            <button
              onClick={() => {
                toggleMenu(module.id);
                handleModuleClick();
              }}
              className={`flex items-center w-full ${isContentVisible ? 'px-4' : 'px-2'} py-3 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md ${!isContentVisible ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5" />
              {isContentVisible && <span className="ml-3">{module.name}</span>}
              {isContentVisible && <ChevronRight className={`w-5 h-5 ml-auto transition-transform ${isOpen ? 'rotate-90' : ''}`} />}
            </button>
          ) : (
            <Link
              to={module.path}
              onClick={handleModuleClick}
              className={`flex items-center ${isContentVisible ? 'px-4' : 'px-2'} py-3 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md ${!isContentVisible ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5" />
              {isContentVisible && <span className="ml-3">{module.name}</span>}
            </Link>
          )}
          {isContentVisible && isOpen && hasChildren && (
            <div className="ml-6 space-y-1">
              {module.children?.map((child, index) => renderModule(child, level + 1, index))}
            </div>
          )}
        </div>
      );
    } else {
      const ChildIcon = module.icon ? iconMap[module.icon] : null;
      return (
        <div key={`${module.id}-${index}`}>
          {hasChildren ? (
            <button
              onClick={() => toggleMenu(module.id)}
              className="flex items-center w-full px-4 py-3 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            >
              {ChildIcon && <ChildIcon className="w-5 h-5 mr-3" />}
              {module.name}
              <ChevronRight className={`w-5 h-5 ml-auto transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </button>
          ) : (
            <Link to={module.path} className="flex items-center px-4 py-3 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md gap-3">
              {ChildIcon ? (
                <ChildIcon className="w-5 h-5 mr-3" />
              ) : (
                <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              )}
              {module.name}
            </Link>
          )}
          {isOpen && hasChildren && (
            <div className="ml-6 space-y-1">
              {module.children?.map((child, index) => renderModule(child, level + 1, index))}
            </div>
          )}
        </div>
      );
    }
  };
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        onClose?.(); 
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen, onClose]);

  return (
    <aside className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 
      ${isCollapsed ? 'md:w-20' : 'md:w-64'} 
      ${mobileMenuOpen ? 'fixed w-64' : 'hidden'} 
      md:block md:relative 
      inset-y-0 left-0 z-50`}>
      <div className="px-4 pt-6 pb-4 h-full flex flex-col">
        
        {/* LOGO AND MOBILE CLOSE BUTTON CONTAINER */}
        <div className={`flex items-center ${mobileMenuOpen ? 'mb-2 justify-between' : 'mb-4 justify-center'}`}>
          
          {/* 1. Logo Display */}
          {/* Show full logo when content is visible (desktop open or mobile) */}
        {isContentVisible && (
            <button
              onClick={handleLogoClick}
              className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
            >
              <img
                src={fleetLogoWithText}
                alt="Fleet Logo"
                className="h-8 w-46"
              />
            </button>
          )}
          {/* Show icon logo when collapsed (desktop only) */}
          {!isContentVisible && !isMobile && (
            <button
              onClick={handleLogoClick}
              className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
            >
              <img
                src={fleetLogo}
                alt="Fleet Logo"
                className="h-8 w-auto"
              />
            </button>
          )}

          {/* 2. Close button for mobile - displayed beside the logo on the right */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <button
                onClick={onClose}
                className="p-2 mt-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          )}
        </div>
        {/* END LOGO AND MOBILE CLOSE BUTTON CONTAINER */}
        
        {/* Collapse Button - Hidden in Mobile View (isMobile is true) */}
        {!isMobile && (
          <div className="flex items-center justify-between mb-2">
            {isContentVisible && <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Modules</h2>}
            <button
              onClick={toggleCollapse} 
              className={`p-2.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 ${isContentVisible ? 'ml-auto' : 'mx-auto'}`}
            >
              {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>
        )}
        
        {/* NAVIGATION MENU */}
        <nav className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            modulesData.modules.map((module: Module, index: number) => renderModule(module, 0, index))
          )}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;