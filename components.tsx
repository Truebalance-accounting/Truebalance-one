import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useSite } from './context';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Linkedin, Twitter, 
  ChevronRight, ArrowRight, LayoutDashboard, FileEdit, Settings
} from 'lucide-react';

export const Header: React.FC = () => {
  const { data, isAdmin } = useSite();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">True Balance</span>
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-brand-700' : 'text-slate-500 hover:text-brand-700'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
             {isAdmin ? (
                <NavLink to="/admin" className="hidden md:flex items-center gap-2 text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <LayoutDashboard size={16} /> Admin Mode
                </NavLink>
             ) : (
               <NavLink to="/login" className="hidden md:block text-xs text-slate-400 hover:text-slate-600">Admin Login</NavLink>
             )}
             
            <NavLink
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-brand-700 hover:bg-brand-900 transition-all shadow-sm"
            >
              Get Started
            </NavLink>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-500 hover:text-slate-700 focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
             <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 mt-4 text-center rounded-md text-base font-medium bg-brand-700 text-white"
              >
                Get Started
              </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  const { data } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <span className="font-bold text-xl text-white tracking-tight">True Balance</span>
            </div>
            <p className="text-sm text-slate-400 mb-6">
              Professional accounting services tailored for small and medium-sized businesses. Accurate, reliable, and proactive.
            </p>
            <div className="flex space-x-4">
              {data.companyInfo.social.facebook && <a href={data.companyInfo.social.facebook} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500"><Facebook size={20} /></a>}
              {data.companyInfo.social.linkedin && <a href={data.companyInfo.social.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500"><Linkedin size={20} /></a>}
              {data.companyInfo.social.twitter && <a href={data.companyInfo.social.twitter} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500"><Twitter size={20} /></a>}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/" className="hover:text-brand-500 transition">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:text-brand-500 transition">About Us</NavLink></li>
              <li><NavLink to="/services" className="hover:text-brand-500 transition">Services</NavLink></li>
              <li><NavLink to="/blog" className="hover:text-brand-500 transition">News & Insights</NavLink></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Bookkeeping</li>
              <li>Tax Planning</li>
              <li>Payroll</li>
              <li>QuickBooks Setup</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-500 mt-0.5 flex-shrink-0" />
                <span>{data.companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-500 flex-shrink-0" />
                <span>{data.companyInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-500 flex-shrink-0" />
                <span>{data.companyInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {year} {data.companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
