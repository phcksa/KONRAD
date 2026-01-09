
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Menu, X, Search, Bell, UserCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-medical-600 rounded-lg group-hover:bg-medical-700 transition-colors">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Med<span className="text-medical-600">LMS</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Courses</Link>
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Instructors</Link>
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Accreditation</Link>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center space-x-4">
              <button className="text-slate-500 hover:text-medical-600">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-slate-500 hover:text-medical-600">
                <Bell className="h-5 w-5" />
              </button>
              <button className="flex items-center space-x-2 text-sm font-medium text-slate-700 hover:text-medical-600">
                <UserCircle className="h-6 w-6" />
                <span>My Learning</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-medical-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/" className="block px-3 py-2 text-base font-medium text-slate-600">Courses</Link>
            <Link to="/" className="block px-3 py-2 text-base font-medium text-slate-600">Instructors</Link>
            <Link to="/" className="block px-3 py-2 text-base font-medium text-slate-600">Accreditation</Link>
            <div className="pt-4 border-t border-slate-100 mt-4">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-medical-600">My Dashboard</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
