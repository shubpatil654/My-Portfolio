import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        
        {/* Left: Brand Monogram & Name */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Shubham Patil - Home"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0B1020] flex items-center justify-center text-white font-extrabold text-sm tracking-tight shadow-xs">
            <span>SP</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-[#0B1020] text-sm leading-tight group-hover:text-brand-blue transition-colors">
              {siteConfig.name}
            </span>
            <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase">
              UI/UX DESIGNER
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'text-brand-blue font-semibold'
                    : 'text-slate-600 hover:text-[#0B1020]'
                }`}
              >
                {link.name}
                {active && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand-blue rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-brand-blue text-white hover:bg-brand-blue-hover shadow-sm hover:shadow-blue-glow transition-all duration-300"
          >
            <span>Let's Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-b border-slate-200 bg-white px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-2 text-left">
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-blue-50 text-brand-blue font-semibold'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-slate-100">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-brand-blue text-white font-semibold text-xs text-center shadow-sm"
                >
                  <span>Let's Connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
