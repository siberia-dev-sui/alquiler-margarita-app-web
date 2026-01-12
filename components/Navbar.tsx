
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">M</div>
        <span className="text-xl font-bold tracking-tight">Alquiler Margarita</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#" className="hover:text-black transition-colors">Alojamiento</a>
        <a href="#" className="hover:text-black transition-colors">Servicios</a>
        <a href="#" className="hover:text-black transition-colors">Vehículos</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-4 py-2 text-sm font-semibold border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
          Concierge
        </button>
        <button className="px-5 py-2 text-sm font-semibold bg-black text-white rounded-full hover:bg-slate-800 transition-colors">
          Iniciar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
