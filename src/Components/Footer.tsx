import React from 'react';
import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 py-12 px-6 lg:px-12">
      <div className="w-full text-center">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <Home className="w-8 h-8 text-blue-400" />
          <span className="text-2xl font-bold text-white">SmartOtthon</span>
        </div>
        <p className="text-gray-400 mb-4">
          Professzionális smart home megoldások Magyarországon
        </p>
        <p className="text-gray-500 text-sm">
          © 2024 SmartOtthon. Minden jog fenntartva.
        </p>
      </div>
    </footer>
  );
}