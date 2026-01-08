import React, { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="w-full px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <Home className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold text-white">SmartOtthon</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#szolgaltatasok" className="text-gray-300 hover:text-blue-400 transition-colors">Szolgáltatások</a>
            <a href="#elonyok" className="text-gray-300 hover:text-blue-400 transition-colors">Előnyök</a>
            <a href="#kapcsolat" className="text-gray-300 hover:text-blue-400 transition-colors">Kapcsolat</a>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-lg w-full">
          <div className="px-6 pt-2 pb-4 space-y-3">
            <a href="#szolgaltatasok" className="block text-gray-300 hover:text-blue-400 py-2" onClick={() => setIsMenuOpen(false)}>Szolgáltatások</a>
            <a href="#elonyok" className="block text-gray-300 hover:text-blue-400 py-2" onClick={() => setIsMenuOpen(false)}>Előnyök</a>
            <a href="#kapcsolat" className="block text-gray-300 hover:text-blue-400 py-2" onClick={() => setIsMenuOpen(false)}>Kapcsolat</a>
          </div>
        </div>
      )}
    </nav>
  );
}