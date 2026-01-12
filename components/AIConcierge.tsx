
import React, { useState } from 'react';
import { getGeminiRecommendation } from '../services/geminiService';
import { PROPERTIES } from '../constants';

const AIConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse('');
    try {
      const result = await getGeminiRecommendation(query, PROPERTIES);
      setResponse(result);
    } catch (err) {
      setResponse("Hubo un error con la solicitud. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 w-12 h-12 rounded-lg shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-slate-800 dark:border-slate-200"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
      ) : (
        <div className="bg-white dark:bg-slate-900 w-[380px] h-[550px] rounded-xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800 animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-slate-900 dark:bg-slate-950 p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-xl">🏝️</span>
              <div>
                <h3 className="font-bold text-[14px] leading-tight">Margarita Concierge</h3>
                <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">IA Assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1.5 rounded transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
            {response ? (
              <div className="bg-white dark:bg-slate-800 p-5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed text-[13px] font-medium animate-in fade-in">
                {response}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">
                  Pregúntame sobre disponibilidad de villas o alquiler de autos.
                </p>
              </div>
            )}
            {loading && (
              <div className="flex gap-1.5 items-center px-4">
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></div>
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-3">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Escribe tu duda..."
              className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-lg text-[13px] font-medium focus:outline-none border border-slate-200 dark:border-slate-700 focus:ring-1 focus:ring-slate-900 transition-all text-slate-900 dark:text-white"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-slate-900 dark:bg-white text-white dark:text-black px-4 rounded-lg hover:opacity-90 transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIConcierge;
