import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const isWorkSubpage = location.pathname.startsWith('/work/') || location.pathname.startsWith('/projects/');
  const backTarget = isWorkSubpage ? '/work' : '/';

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'CV', href: '/cv' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href === '/cv') return location.pathname === '/cv' || location.pathname === '/resume';
    return location.pathname.startsWith(href);
  };

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#E5E5E7]/80 transition-all">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-24 h-16 flex items-center justify-between">
        {/* Brand Tag or Back Link */}
        <div className="flex items-center gap-4">
          {!isHomePage && (
            <Link
              to={backTarget}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#86868B] hover:text-[#1D1D1F] transition-colors pr-3 border-r border-[#E5E5E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </Link>
          )}
          <Link
            to="/"
            className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1D1D1F] font-mono hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
          >
            MICHEAL UZONDU
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-xs font-medium transition-colors tracking-wide relative py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded ${
                  active
                    ? 'text-[#1D1D1F] font-semibold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1D1D1F] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 text-[#1D1D1F] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-b border-[#E5E5E7] px-6 py-6 space-y-4"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-sm font-medium transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded ${
                  active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </motion.div>
      )}
    </header>
  );
};
