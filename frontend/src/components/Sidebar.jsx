import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CarFront,
  Layers,
  CalendarDays,
  Users,
  Wallet,
  Wrench,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  X,
} from 'lucide-react';

const menuItems = [
  {
    title: 'Dashboard',
    path: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Vehicles',
    path: '/admin/vehicles',
    icon: CarFront,
  },
  {
    title: 'Categories',
    path: '/admin/categories',
    icon: Layers,
  },
  {
    title: 'Bookings',
    path: '/admin/bookings',
    icon: CalendarDays,
  },
  {
    title: 'Customers',
    path: '/admin/customers',
    icon: Users,
  },
  {
    title: 'Payments',
    path: '/admin/payments',
    icon: Wallet,
  },
  {
    title: 'Maintenance',
    path: '/admin/maintenance',
    icon: Wrench,
  },
  {
    title: 'Reports',
    path: '/admin/reports',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Settings',
    path: '/admin/settings',
    icon: Settings,
  },
];

function Sidebar({ isOpen = false, onClose, onLogout }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[260px]
        bg-white border-r border-gray-200 flex flex-col
        transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-gray-100">
          <NavLink
            to="/admin"
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-[#5937E0] flex items-center justify-center">
              <CarFront size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Ride<span className="text-[#5937E0]">Easy</span>
              </h1>

              <p className="text-[11px] text-gray-400">
                Admin Panel
              </p>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden text-gray-500 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="px-3 mb-4 text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
            Main Menu
          </p>

          <nav className="space-y-1.5">
            {menuItems.map(({ title, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/admin'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3
                  rounded-lg text-sm font-medium
                  transition-colors duration-200
                  ${
                    isActive
                      ? 'bg-[#5937E0] text-white'
                      : 'text-gray-600 hover:bg-[#5937E0]/5 hover:text-[#5937E0]'
                  }`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{title}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3
            text-sm font-medium text-red-500 rounded-lg
            hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut size={19} strokeWidth={1.8} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;