import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, Sun, Moon, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
    setShowLogoutDialog(false);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'News', path: '/news' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  const navItemTextColorClass = 'text-dark-color-navbar';
  const mobileMenuButtonTextColorClass = 'text-dark-color-navbar';

  return (
    <motion.nav
      initial={false}
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled || !isHomePage || isOpen ? 'navbar-glass shadow-lg' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2" aria-label="Dzikwa Trust Home">
            <img className="h-16 w-auto" alt="Dzikwa Trust Logo" src="data:image/png;base64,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" />
          </Link>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative text-sm xl:text-base font-semibold tracking-wide px-2 xl:px-3 py-2 rounded-lg transition-colors duration-300 ${location.pathname === item.path ? 'text-primary-custom' : navItemTextColorClass}`}
                >
                  {item.name}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="underline"
                      className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-primary-custom"
                    />
                  )}
                </motion.div>
              </Link>
            ))}
             {user && (
                <div className="group relative">
                  <Link to="/admin">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center relative text-sm xl:text-base font-semibold tracking-wide px-2 xl:px-3 py-2 rounded-lg transition-colors duration-300 ${location.pathname.startsWith('/admin') ? 'text-primary-custom' : navItemTextColorClass}`}
                    >
                      Admin <ChevronDown className="w-4 h-4 ml-1" />
                    </motion.div>
                  </Link>
                  
                  <div className="absolute left-0 mt-0 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                     <Link to="/admin" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Dashboard</Link>
                     <Link to="/admin/sponsor-a-child" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Manage Children</Link>
                     <Link to="/admin/sponsorship-applications" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Sponsorship Apps</Link>
                     <Link to="/admin/subscribers" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Subscribers</Link>
                  </div>
                </div>
             )}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={`rounded-full ${navItemTextColorClass} hover:bg-black/10 dark:hover:bg-white/10`}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-6 w-6" />}
                </motion.div>
              </AnimatePresence>
            </Button>

            {!user ? (
              <>
                <Link to="/sponsor">
                  <Button
                    variant="outline"
                    className={`bg-primary-custom hover:bg-primary-hover text-white donation-pulse rounded-xl px-4 xl:px-5 py-2 text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                  >
                    Sponsor
                  </Button>
                </Link>
                <Link to="/donate">
                  <Button
                    className="bg-primary-custom hover:bg-primary-hover text-white donation-pulse rounded-xl px-4 xl:px-5 py-2 text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    Donate
                  </Button>
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                 <div className="flex flex-col items-end mr-2">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Logged in as</span>
                    <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{user.email?.split('@')[0]}</span>
                 </div>
                 
                 <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
                  <DialogTrigger asChild>
                    <Button
                        variant="destructive"
                        size="sm"
                        className="rounded-xl px-4 shadow-md transition-all hover:scale-105"
                    >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Logout</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to log out of your account?
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                      <Button variant="outline" onClick={() => setShowLogoutDialog(false)}>Cancel</Button>
                      <Button variant="destructive" onClick={handleLogout}>Logout</Button>
                    </DialogFooter>
                  </DialogContent>
                 </Dialog>
              </div>
            )}
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={`rounded-full ${mobileMenuButtonTextColorClass} hover:bg-black/10 dark:hover:bg-white/10`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-6 w-6" />}
            </Button>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-md ${mobileMenuButtonTextColorClass}`} aria-label="Open menu" aria-expanded={isOpen}>
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-secondary-color/95 dark:bg-secondary-color/95 backdrop-blur-md"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
               {user && (
                 <div className="px-4 py-3 mb-4 bg-primary-custom/10 rounded-xl">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Logged in as</p>
                    <p className="font-semibold text-primary-custom">{user.email}</p>
                 </div>
               )}

              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-lg font-semibold rounded-xl transition-all duration-300 ${location.pathname === item.path
                    ? 'text-primary-custom bg-primary-custom/10'
                    : 'text-dark-color-navbar hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {user && (
                 <>
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-lg font-semibold rounded-xl text-dark-color-navbar hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/admin/sponsor-a-child"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-lg font-semibold rounded-xl text-dark-color-navbar hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      Manage Children
                    </Link>
                    <Link
                      to="/admin/sponsorship-applications"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-lg font-semibold rounded-xl text-dark-color-navbar hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      Sponsorship Apps
                    </Link>
                 </>
              )}

              <div className="space-y-3 mt-6 pt-4 border-t border-border-color">
                {!user ? (
                    <>
                        <Link to="/sponsor" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-light-custom text-dark-color-navbar rounded-xl py-3 text-lg font-semibold dark:bg-gray-700">
                            Become a Sponsor
                        </Button>
                        </Link>
                        <Link to="/donate" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-primary-custom hover:bg-primary-hover text-white rounded-xl py-3 text-lg font-semibold">
                            Donate <Heart className="ml-2 w-5 h-5" />
                        </Button>
                        </Link>
                    </>
                ) : (
                    <Button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl py-3 text-lg font-semibold">
                        Logout <LogOut className="ml-2 w-5 h-5" />
                    </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;