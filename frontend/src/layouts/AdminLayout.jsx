import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Header from '../components/AdminHeader';

function AdminLayout() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [admin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rideeasy_admin'));
    } catch {
      return null;
    }
  });

  // Open Sidebar
  const handleOpenSidebar = () => {
    setSidebarOpen(true);
  };

  // Close Sidebar
  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  // Admin Logout
  const handleLogout = () => {
    localStorage.removeItem('rideeasy_admin');
    localStorage.removeItem('rideeasy_admin_token');

    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC]">

      {/* Admin Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[260px] flex flex-col">

        {/* Admin Header */}
        <Header
          admin={admin}
          onMenuClick={handleOpenSidebar}
          onLogout={handleLogout}
        />

        {/* Page Content */}
        <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>

        {/* Admin Footer */}
        <footer className="px-6 py-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} RideEasy Vehicle
            Management System. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default AdminLayout;