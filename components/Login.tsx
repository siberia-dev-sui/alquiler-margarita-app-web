
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('invitado@margarita.com');

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-500">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-slate-200 dark:bg-blue-500/10 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-slate-100 dark:bg-emerald-500/10 rounded-full blur-[120px] opacity-50"></div>
      </div>

      <div className="z-10 w-full max-w-[440px] p-12 bg-white dark:bg-slate-900/40 backdrop-blur-2xl border border-slate-100 dark:border-white/5 rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)]">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.75rem] flex items-center justify-center mx-auto mb-8 font-black text-3xl shadow-2xl rotate-3">M</div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight">Margarita <br /> Premium</h1>
          <p className="text-slate-400 dark:text-slate-500 mt-4 font-medium">Inicia sesión para gestionar tus reservas.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4.5 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white/20 transition-all font-medium"
              placeholder="nombre@ejemplo.com"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Contraseña</label>
            <input 
              type="password" 
              defaultValue="password123"
              className="w-full px-6 py-4.5 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white/20 transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl text-sm uppercase tracking-widest mt-4"
          >
            Entrar al Portal
          </button>
        </form>

        <div className="mt-12 text-center text-xs font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
          ¿Problemas al entrar? <a href="#" className="text-slate-900 dark:text-white hover:underline decoration-2 underline-offset-4">Soporte VIP</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
