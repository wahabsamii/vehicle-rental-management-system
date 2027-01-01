import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Menu,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from 'lucide-react';

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/vehicles': 'Vehicles',
  '/admin/vehicles/add': 'Add Vehicle',
  '/admin/categories': 'Categories',
  '/admin/bookings': 'Bookings',
  '/admin/customers': 'Customers',
  '/admin/payments': 'Payments',
  '/admin/maintenance': 'Maintenance',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
};

function AdminHeader({ onMenuClick, onLogout, admin }) {
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const pageTitle =
    pageTitles[location.pathname] || 'Admin Panel';

  const adminName = admin?.name || 'Administrator';
  const adminEmail = admin?.email || 'Admin Account';

  return (
    <header className="sticky top-0 z-30 h-20 bg-white border-b border-gray-200 px-4 md:px-8 flex items-center justify-between">

      {/* Left Section */}
      <div className="flex items-center gap-4">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu size={24} />
        </button>

        {/* Page Title */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-900">
            {pageTitle}
          </h2>

          <p className="hidden sm:block text-xs text-gray-500 mt-1">
            RideEasy Management System
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationOpen(!notificationOpen);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notificationOpen}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#5937E0]/10 hover:text-[#5937E0] transition-colors cursor-pointer"
          >
            <Bell size={20} />
          </button>

          {notificationOpen && (
            <div className="absolute right-0 mt-4 w-64 sm:w-80 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">

              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">
                  Notifications
                </h3>
              </div>

              <div className="py-10 px-4 text-center">
                <Bell
                  size={30}
                  className="mx-auto text-gray-300 mb-3"
                />

                <p className="text-sm text-gray-500">
                  No new notifications
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="hidden sm:block h-9 w-px bg-gray-200" />

        {/* Admin Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationOpen(false);
            }}
            aria-expanded={profileOpen}
            aria-label="Admin profile menu"
            className="flex items-center gap-3 cursor-pointer"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-[#5937E0]/10 flex items-center justify-center text-[#5937E0] font-bold">
              {adminName.charAt(0).toUpperCase()}
            </div>

            {/* Admin Information */}
            <div className="hidden md:block text-left">
              <h4 className="text-sm font-semibold text-gray-900">
                {adminName}
              </h4>

              <p className="text-xs text-gray-500">
                Admin
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden sm:block text-gray-500 transition-transform ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 mt-4 w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">

              <div className="px-4 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900">
                  {adminName}
                </p>

                <p className="text-xs text-gray-500 mt-1 break-all">
                  {adminEmail}
                </p>
              </div>

              <div className="p-2">

                <Link
                  to="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                >
                  <User size={18} />
                  My Profile
                </Link>

                <Link
                  to="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                >
                  <Settings size={18} />
                  Settings
                </Link>

              </div>

              <div className="p-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout?.();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-red-500 hover:bg-red-50 cursor-pointer"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;