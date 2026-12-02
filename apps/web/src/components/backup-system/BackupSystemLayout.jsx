import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useBackupAuth } from '@/hooks/useBackupAuth';
import {
  LayoutDashboard,
  HardDrive,
  FileText,
  Upload,
  CalendarClock,
  History,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/backup-system/dashboard' },
  { name: 'All Modules', icon: <HardDrive className="w-5 h-5" />, path: '/backup-system/modules' },
  { name: 'Documents', icon: <FileText className="w-5 h-5" />, path: '/backup-system/documents' },
  { name: 'Upload', icon: <Upload className="w-5 h-5" />, path: '/backup-system/uploads' },
  { name: 'Schedules', icon: <CalendarClock className="w-5 h-5" />, path: '/backup-system/schedules' },
  { name: 'History', icon: <History className="w-5 h-5" />, path: '/backup-system/history' },
  { name: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/backup-system/settings' },
];

const Sidebar = ({ isCollapsed, toggleCollapse }) => {
  const location = useLocation();
  const { user, signOut } = useBackupAuth();

  return (
    <motion.div
      layout
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 h-full bg-gray-900 text-gray-200 flex flex-col z-40 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      <div className="flex items-center justify-between p-4 h-20 border-b border-gray-700">
        {!isCollapsed && (
          <Link to="/backup-system/dashboard" className="flex items-center space-x-2">
            <img className="h-10 w-auto" alt="Dzikwa Trust Logo" src="https://www.dzikwatrust.org/wp-content/uploads/2023/12/dzikwa-logo-hhh.png" />
          </Link>
        )}
        <Button variant="ghost" size="icon" onClick={toggleCollapse} className="text-gray-400 hover:bg-gray-700 hover:text-white">
          {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </Button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center rounded-lg transition-colors duration-200
                        ${location.pathname.startsWith(item.path) ? 'bg-primary-custom/80 text-white' : 'hover:bg-gray-700 hover:text-white'}
                        ${isCollapsed ? 'justify-center p-3' : 'p-3'}`}
            title={isCollapsed ? item.name : ''}
          >
            {item.icon}
            {!isCollapsed && <span className="ml-3 font-medium">{item.name}</span>}
          </Link>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-700">
        <div className={`flex items-center p-3 rounded-lg ${isCollapsed ? 'justify-center' : ''}`}>
           {!isCollapsed && <div className="flex-1 truncate mr-2">
                <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
                <p className="text-xs text-gray-400">Admin</p>
            </div>}
            <Button onClick={signOut} variant="ghost" size="icon" className="text-gray-400 hover:bg-red-500/20 hover:text-red-400">
                <LogOut className="w-5 h-5" />
            </Button>
        </div>
      </div>
    </motion.div>
  );
};


const BackupSystemLayout = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleCollapse = () => setIsCollapsed(!isCollapsed);

    return (
        <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
            <div className="hidden md:block">
                <Sidebar isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} />
            </div>
            
            {/* Mobile Header and Menu */}
            <div className="md:hidden flex items-center justify-between p-4 bg-gray-900 text-white h-20">
                <Link to="/backup-system/dashboard">
                    <img className="h-10 w-auto" alt="Dzikwa Trust Logo" src="https://www.dzikwatrust.org/wp-content/uploads/2023/12/dzikwa-logo-hhh.png" />
                </Link>
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(true)}>
                    <Menu />
                </Button>
            </div>
            <AnimatePresence>
            {isMobileMenuOpen && (
                <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ duration: 0.3 }}
                    className="fixed top-0 left-0 w-64 h-full bg-gray-900 z-50 md:hidden"
                >
                    <Sidebar isCollapsed={false} toggleCollapse={() => setMobileMenuOpen(false)} />
                </motion.div>
            )}
            </AnimatePresence>


            <motion.main
                layout
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className={`transition-all duration-300 ${isCollapsed ? 'md:ml-20' : 'md:ml-64'}`}
            >
                <div className="pt-0 md:pt-20"> {/* Remove padding-top for mobile, keep for desktop */}
                     <Outlet />
                </div>
            </motion.main>
        </div>
    );
};

export default BackupSystemLayout;