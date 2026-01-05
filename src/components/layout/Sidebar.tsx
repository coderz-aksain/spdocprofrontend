import React, { useState, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  DollarSign,
  Award,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  
} from 'lucide-react';

import SevenProcure from "../../images/icon.png"

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
  const [certificatesOpen, setCertificatesOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/tender', label: 'Tender Document', icon: FileText },
    { path: '/quotation', label: 'Quotation', icon: DollarSign },
    { 
      path: '/certificates', 
      label: 'Certificates', 
      icon: Award,
      hasSubmenu: true,
      submenu: [
        { path: '/certificates/internship', label: 'Internship Certificate' },
        { path: '/certificates/appreciation', label: 'In-House Appreciation' },
        { path: '/certificates/annual-award', label: 'Annual Award' },
        { path: '/certificates/anniversary', label: 'Work Anniversary' }
      ]
    },
    { path: '/offer-letter', label: 'Offer Letter', icon: FileText },
    { path: '/joining-letter', label: 'Joining Letter', icon: FileText }
  ];

  const isActiveRoute = (path: string) => {
    if (path === '/certificates') {
      return location.pathname.startsWith('/certificates');
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      
      <aside className={`
        fixed lg:sticky  bg-cover bg-center bg-white/80 backdrop-blur-md border-r border-gray-200/50 z-50 transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-16 -translate-x-full lg:translate-x-0' : 'w-64 translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <img className="h-8 w-8"  src={SevenProcure} alt="" />
                <div>
                  <h2 className="text-lg font-semibold text-orange-600/80"> SP Docpro</h2>
                  {/* <p className="text-xs text-gray-500">Admin Portal</p> */}
                </div>
              </div>
            )}
            
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isCollapsed ? <Menu size={18} /> : <X size={18} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <div key={item.path} className="relative" onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setHoveredItem(item.path); }} onMouseLeave={() => { timeoutRef.current = setTimeout(() => setHoveredItem(null), 150); }}>
                {/* Main menu item */}
                {item.hasSubmenu ? (
                  <div
                    className={`
                      flex items-center w-full px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer
                      ${isCollapsed ? 'justify-center' : 'justify-between'}
                      ${
                        isActiveRoute(item.path)
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                    onClick={() => setCertificatesOpen(!certificatesOpen)}
                  >
                    <div
                      className={`flex items-center ${
                        isCollapsed ? 'justify-center' : 'space-x-3'
                      }`}
                    >
                      <item.icon
                        size={20}
                        className={isActiveRoute(item.path) ? 'text-blue-600' : 'text-gray-500'}
                      />

                      {!isCollapsed && (
                        <span className="font-medium whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                    </div>

                    {!isCollapsed && (
                      <div className="transition-transform duration-200">
                        {certificatesOpen ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`
                      flex items-center w-full px-3 py-3 rounded-lg transition-all duration-200
                      ${isCollapsed ? 'justify-center' : 'justify-between'}
                      ${
                        isActiveRoute(item.path)
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    <div
                      className={`flex items-center ${
                        isCollapsed ? 'justify-center' : 'space-x-3'
                      }`}
                    >
                      <item.icon
                        size={20}
                        className={isActiveRoute(item.path) ? 'text-blue-600' : 'text-gray-500'}
                      />

                      {!isCollapsed && (
                        <span className="font-medium whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                    </div>
                  </Link>
                )}

                {/* Hover tooltip/submenu */}
                {isCollapsed && hoveredItem === item.path && (
                  item.hasSubmenu ? (
                    <div className="absolute left-full top-0 ml-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50" onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setHoveredItem(item.path); }} onMouseLeave={() => { timeoutRef.current = setTimeout(() => setHoveredItem(null), 150); }}>
                      {item.submenu?.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="absolute left-full top-0 ml-2 bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 z-50 text-sm text-gray-700" onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setHoveredItem(item.path); }} onMouseLeave={() => { timeoutRef.current = setTimeout(() => setHoveredItem(null), 150); }}>
                      {item.label}
                    </div>
                  )
                )}

                {/* Submenu */}
                {item.hasSubmenu && certificatesOpen && !isCollapsed && (
                  <div className="mt-2 ml-6 space-y-1">
                    {item.submenu?.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className={`
                          block px-3 py-2 rounded-lg text-sm transition-colors
                          ${location.pathname === subItem.path
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }
                        `}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* User Profile */}
          {/* <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <img className="h-8 w-8 rounded-full" src={SevenProcure} alt="User" />
              <div>
                <p className="text-sm font-medium text-gray-700">Admin User</p>
                <p className="text-xs text-gray-500">admin@company.com</p>
              </div>
            </div>
          </div> */}
        </div>
      </aside>
    </>
  );
};