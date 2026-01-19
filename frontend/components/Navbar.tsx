"use client";
import { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="font-bold text-xl tracking-tight text-slate-900">TechShield</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#services" className="text-slate-600 hover:text-blue-600 font-medium transition">Services</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition">Portfolio</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition">Blog</a>
            <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 focus:outline-none">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#services" className="block px-3 py-2 text-slate-600 font-medium">Services</a>
            <a href="#" className="block px-3 py-2 text-slate-600 font-medium">Portfolio</a>
            <a href="#contact" className="block px-3 py-2 text-blue-600 font-bold">Contact Us</a>
          </div>
        </div>
      )}
    </nav>
  );
}