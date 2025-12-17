import { useState } from 'react';
import Header from '@/components/pages/contents/layouts/header';
import Sidebar from '@/components/pages/contents/layouts/sidebar';
import Content from '@/components/pages/contents/layouts/content';
import Footer from '@/components/pages/contents/layouts/footer';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Renamed to isOpen for better semantics in Layout context
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 

  // Function to toggle the sidebar collapse state (Desktop only)
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Function to open sidebar when module is clicked in collapsed mode
  const handleModuleClick = () => {
    if (!isSidebarOpen) {
      setIsSidebarOpen(true);
    }
  };

  const handleMobileMenuClick = () => {
    setMobileMenuOpen(true);
  };

  return (
    <>
      {/* Mobile: Header first with burger menu */}
      <div className="md:hidden">
        <Header onMenuClick={handleMobileMenuClick} showMenuButton />
      </div>
      
      {/* Main Layout Container (Desktop: flex-row) */}
      <div className="flex flex-col md:flex-row min-h-screen">
        
        {/* 1. Sidebar */}
        <Sidebar 
          mobileMenuOpen={mobileMenuOpen} 
          onClose={() => setMobileMenuOpen(false)} 
          // Pass `isSidebarOpen` down, which controls the width and content visibility
          isCollapsed={!isSidebarOpen} 
          toggleCollapse={toggleSidebar}
          isMobile={mobileMenuOpen && window.innerWidth < 768} 
          onModuleClick={handleModuleClick}
        />
        
        {/* Overlay for mobile when sidebar is open */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
        
        {/* 2. Main Content Area */}
        {/* The main content area takes up the remaining space using flex-1 */}
        {/* ***REMOVED dynamic md:ml-xx classes here*** */}
        <div className="flex flex-col flex-1 min-h-screen">
          
          {/* Desktop: Header inside main content area */}
          <div className="hidden md:block">
            <Header /> 
          </div>
          <Content />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Layout;