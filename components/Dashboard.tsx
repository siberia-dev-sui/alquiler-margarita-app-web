
import React, { useState, useEffect } from 'react';
import { MOCK_USER, PROPERTIES, MOCK_BOOKINGS } from '../constants';
import PropertyCard from './PropertyCard';
import { Property, Booking } from '../types';

// --- ICONOS ---
const Icons = {
  Explore: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Vehicles: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>,
  Bookings: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  ThemeSun: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>,
  ThemeMoon: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
  Filter: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/></svg>,
  Check: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Close: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  LogoVector: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 4L3 20H21L12 4Z" fill="currentColor" fillOpacity="0.1"/><path d="M12 4L3 20H21L12 4Z" stroke="currentColor" strokeLinejoin="round"/><path d="M9 16L12 11L15 16"/></svg>,
  ChevronLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
  ChevronRight: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
};

// --- COMPONENTE CALENDARIO SIMPLE ---
const SimpleCalendar: React.FC<{ 
  onDateSelect: (start: Date | null, end: Date | null) => void,
  selectedStart: Date | null,
  selectedEnd: Date | null
}> = ({ onDateSelect, selectedStart, selectedEnd }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    return { days, firstDay };
  };

  const { days, firstDay } = getDaysInMonth(currentMonth);
  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

  const handleDayClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    // Reset if both selected or clicking before start
    if ((selectedStart && selectedEnd) || (selectedStart && clickedDate < selectedStart)) {
      onDateSelect(clickedDate, null);
    } else if (selectedStart && !selectedEnd) {
      onDateSelect(selectedStart, clickedDate);
    } else {
      onDateSelect(clickedDate, null);
    }
  };

  const isSelected = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (!selectedStart) return false;
    if (selectedEnd) {
      return date >= selectedStart && date <= selectedEnd;
    }
    return date.getTime() === selectedStart.getTime();
  };

  const isRangeStart = (day: number) => {
    if (!selectedStart) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === selectedStart.getTime();
  };

  const isRangeEnd = (day: number) => {
    if (!selectedEnd) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === selectedEnd.getTime();
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 select-none">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
          <Icons.ChevronLeft />
        </button>
        <span className="font-bold text-slate-900 dark:text-white capitalize">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </span>
        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
          <Icons.ChevronRight />
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Do','Lu','Ma','Mi','Ju','Vi','Sa'].map(d => (
          <div key={d} className="text-center text-[10px] font-bold text-slate-400 uppercase">{d}</div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
        {Array.from({ length: days }).map((_, i) => {
          const day = i + 1;
          const selected = isSelected(day);
          const start = isRangeStart(day);
          const end = isRangeEnd(day);
          
          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              className={`
                h-9 w-full rounded-lg text-sm font-medium transition-all relative
                ${start || end 
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md z-10' 
                  : selected 
                    ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white' 
                    : 'hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 font-medium">
        <span>*Selecciona ida y vuelta</span>
        {selectedStart && selectedEnd && (
          <span className="text-emerald-500 font-bold">
            {Math.round((selectedEnd.getTime() - selectedStart.getTime()) / (1000 * 60 * 60 * 24))} noches
          </span>
        )}
      </div>
    </div>
  );
};


// --- COMPONENTE DASHBOARD PRINCIPAL ---
const Dashboard: React.FC<{toggleTheme: () => void}> = ({toggleTheme}) => {
  const [activeTab, setActiveTab] = useState<'explorar' | 'reservas' | 'vehiculos' | 'checkout' | 'success'>('explorar');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'zelle' | 'pagomovil' | 'cash' | 'card'>('zelle');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Date State
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    // Reset dates when opening a new property
    if (selectedProperty) {
      setStartDate(null);
      setEndDate(null);
    }
  }, [selectedProperty]);

  const serviceFee = 45;
  const taxes = 12;
  // Calculate nights dynamically
  const nights = startDate && endDate 
    ? Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))) 
    : 0;

  const processPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newBooking: Booking = {
        id: `b${Date.now()}`,
        property: selectedProperty!,
        checkIn: startDate ? startDate.toLocaleDateString('es-ES') : '15/06/2025',
        checkOut: endDate ? endDate.toLocaleDateString('es-ES') : '20/06/2025',
        status: 'confirmado',
        totalPrice: selectedProperty!.price * (nights || 1) + serviceFee + taxes,
        serviceFee: serviceFee,
        taxes: taxes
      };
      setBookings([newBooking, ...bookings]);
      setIsProcessing(false);
      setActiveTab('success');
      setSelectedProperty(null); 
    }, 2000);
  };

  const navItems = [
    { id: 'explorar', icon: Icons.Explore, label: 'Alojamiento' },
    { id: 'vehiculos', icon: Icons.Vehicles, label: 'Autos' },
    { id: 'reservas', icon: Icons.Bookings, label: 'Perfil' },
  ];

  const getFilteredProperties = () => {
    return PROPERTIES.filter(prop => {
      const isVehicle = prop.type.toLowerCase().includes('vehículo');
      if (activeTab === 'vehiculos') return isVehicle;
      if (activeTab === 'explorar') return !isVehicle;
      return false;
    });
  };

  const filteredProperties = getFilteredProperties();

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-sans md:flex-row">
      
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-[88px] flex-col items-center py-8 border-r border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 z-30 fixed h-full transition-colors duration-300">
        <div className="mb-14 group cursor-pointer" onClick={() => setActiveTab('explorar')}>
          {/* Lógica de Logos: Imagen para modo Claro, Vector/Icono para modo Oscuro */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Logo Modo Claro (Imagen) */}
            <img 
              src="https://pub-c189fe722d9d4744a5d65cc9b8a080ff.r2.dev/IMG_7233.PNG" 
              alt="Logo" 
              className="absolute inset-0 w-full h-full object-contain hover:scale-105 transition-all duration-500 dark:opacity-0 opacity-100"
            />
            {/* Logo Modo Oscuro (Vector Blanco) */}
            <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 dark:opacity-100 transition-all duration-500 hover:scale-105">
              <Icons.LogoVector />
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-8 w-full px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center justify-center gap-2 w-full aspect-square rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10' 
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <item.icon />
              <span className="text-[10px] font-semibold tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative md:ml-[88px]">
        
        {/* Mobile Header */}
        <div className="md:hidden absolute top-0 left-0 right-0 z-40 p-4 bg-gradient-to-b from-white dark:from-slate-950 to-transparent">
          <div className="bg-white dark:bg-slate-900/90 backdrop-blur-md rounded-full shadow-card border border-slate-100 dark:border-slate-800 p-2.5 pl-4 flex items-center gap-3">
             <div className="w-8 h-8 relative flex items-center justify-center">
                <img 
                  src="https://pub-c189fe722d9d4744a5d65cc9b8a080ff.r2.dev/IMG_7233.PNG" 
                  alt="Logo" 
                  className="absolute w-full h-full object-contain dark:opacity-0"
                />
                <div className="text-white opacity-0 dark:opacity-100 absolute"><Icons.LogoVector /></div>
             </div>
            <div className="flex-1 overflow-hidden" onClick={() => setActiveTab('explorar')}>
              <p className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                {activeTab === 'vehiculos' ? 'Explorar Autos' : 'Explorar Villas'}
              </p>
            </div>
            <button onClick={toggleTheme} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-white">
              <div className="scale-90 dark:hidden"><Icons.ThemeSun /></div>
              <div className="scale-90 hidden dark:block"><Icons.ThemeMoon /></div>
            </button>
          </div>
        </div>

        {/* Desktop Header */}
        <header className="hidden md:flex h-24 items-center justify-between px-10 bg-slate-50 dark:bg-slate-950 z-20 shrink-0">
          <div className="flex-1 max-w-lg">
            <div className="relative group transition-all duration-300 hover:shadow-lg rounded-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Icons.Search />
              </div>
              <input 
                type="text" 
                placeholder={activeTab === 'vehiculos' ? "Buscar modelo o marca..." : "Buscar destino o villa..."}
                className="w-full pl-12 pr-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-slate-900/5 dark:focus:ring-white/10 placeholder:text-slate-400 text-slate-900 dark:text-white shadow-sm transition-all" 
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 transition-all hover:shadow-md active:scale-95"
            >
              <div className="dark:hidden"><Icons.ThemeSun /></div>
              <div className="hidden dark:block"><Icons.ThemeMoon /></div>
            </button>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <button className="flex items-center gap-3 px-2 py-1.5 rounded-full hover:bg-white dark:hover:bg-slate-900 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-800">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-none tracking-tight">{MOCK_USER.name}</p>
                <p className="text-[10px] font-medium text-emerald-600 mt-1 uppercase tracking-wider">VIP Member</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
                 <img src={MOCK_USER.avatar} alt="User" className="w-full h-full object-cover" />
              </div>
            </button>
          </div>
        </header>

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 md:p-12 pb-32 md:pb-12 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            
            {(activeTab === 'explorar' || activeTab === 'vehiculos') && (
              <div className="animate-in fade-in duration-700 slide-in-from-bottom-4 pt-20 md:pt-0">
                <div className="hidden md:flex items-end justify-between mb-10">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {activeTab === 'explorar' ? 'Encuentra tu refugio' : 'Tu viaje comienza aquí'}
                    </h1>
                    <p className="text-slate-500 mt-2 font-medium tracking-tight">
                      {activeTab === 'explorar' ? 'Colección exclusiva de villas y apartamentos.' : 'Vehículos de alta gama para explorar la isla.'}
                    </p>
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-wider hover:bg-white dark:hover:bg-slate-900 transition-all">
                    <Icons.Filter />
                    <span>Filtros</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                  {filteredProperties.map(prop => (
                    <PropertyCard key={prop.id} property={prop} onSelect={setSelectedProperty} />
                  ))}
                </div>
                
                {filteredProperties.length === 0 && (
                   <div className="py-20 text-center">
                      <p className="text-slate-400 font-medium">No hay resultados disponibles por ahora.</p>
                   </div>
                )}
              </div>
            )}

            {/* View: Checkout Form */}
            {activeTab === 'checkout' && selectedProperty && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 animate-in slide-in-from-bottom-5 duration-500 pb-20 pt-10 md:pt-0">
                
                <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
                  <button onClick={() => setActiveTab(selectedProperty.type.toLowerCase().includes('vehículo') ? 'vehiculos' : 'explorar')} className="hidden lg:flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg> Regresar
                  </button>
                  
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Confirmar y Pagar</h1>

                  <div className="space-y-6">
                    <div className="p-6 md:p-8 border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">Resumen de Fechas</h3>
                      <div className="flex justify-between items-center text-center md:text-left">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Entrada</p>
                          <p className="text-base font-bold text-slate-900 dark:text-white">
                             {startDate ? startDate.toLocaleDateString('es-ES') : '15/06/2025'}
                          </p>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Salida</p>
                          <p className="text-base font-bold text-slate-900 dark:text-white">
                             {endDate ? endDate.toLocaleDateString('es-ES') : '20/06/2025'}
                          </p>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Duración</p>
                          <p className="text-base font-bold text-slate-900 dark:text-white">{nights} {nights === 1 ? 'Noche' : 'Noches'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-slate-500 px-1">Método de Pago</h3>
                      <div className="grid grid-cols-1 gap-3">
                        {[
                          { id: 'zelle', label: 'Zelle', sub: 'Transferencia instantánea' },
                          { id: 'pagomovil', label: 'Pago Móvil', sub: 'Bolívares al cambio' },
                          { id: 'cash', label: 'Efectivo', sub: 'Pago en el sitio' },
                        ].map(method => (
                          <button
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id as any)}
                            className={`flex items-center justify-between p-5 border rounded-2xl transition-all text-left group ${
                              paymentMethod === method.id 
                                ? 'border-slate-900 dark:border-white bg-white dark:bg-slate-800 ring-1 ring-slate-900 dark:ring-white' 
                                : 'border-slate-200 dark:border-slate-800 bg-transparent hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <div>
                              <span className="block text-sm font-bold text-slate-900 dark:text-white">{method.label}</span>
                              <span className="text-xs text-slate-500 font-medium">{method.sub}</span>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-slate-900 dark:border-white' : 'border-slate-300'}`}>
                              {paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-slate-900 dark:bg-white rounded-full"></div>}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={processPayment}
                      disabled={isProcessing}
                      className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-sm rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-3 mt-4"
                    >
                      {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Confirmar Reserva'}
                    </button>
                  </div>
                </div>

                {/* Sidebar Resumen */}
                <aside className="lg:col-span-5 order-1 lg:order-2">
                  <div className="p-6 border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-card sticky top-8">
                    <div className="flex gap-5 mb-6">
                      <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                        <img src={selectedProperty.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex flex-col justify-center py-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selectedProperty.type}</span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug mt-1 mb-2">{selectedProperty.name}</h3>
                        <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                           <span className="text-emerald-500">★ 4.98</span>
                           <span>•</span>
                           <span>{selectedProperty.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-3">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">Desglose de precio</h4>
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>${selectedProperty.price} x {nights} noches</span>
                        <span>${selectedProperty.price * nights}</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>Tarifa de servicio</span>
                        <span>${serviceFee}</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>Impuestos</span>
                        <span>${taxes}</span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
                        <span className="text-base font-bold text-slate-900 dark:text-white">Total</span>
                        <span className="text-xl font-bold text-slate-900 dark:text-white">${selectedProperty.price * nights + serviceFee + taxes}</span>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            )}

            {activeTab === 'success' && (
              <div className="h-[60vh] flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-8">
                  <Icons.Check />
                </div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">¡Reserva Enviada!</h1>
                <p className="text-slate-500 max-w-sm mx-auto mb-10 text-sm leading-relaxed">
                  Hemos recibido tu solicitud. Nuestro equipo de concierge se pondrá en contacto contigo en breve.
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveTab('explorar')} className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl text-sm hover:scale-105 transition-transform">
                    Seguir Explorando
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'reservas' && (
              <div className="animate-in fade-in duration-500 pt-20 md:pt-0 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">Tus Reservas</h1>
                <div className="space-y-4">
                  {bookings.map(booking => (
                    <div key={booking.id} className="group p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex gap-5 hover:shadow-soft transition-all cursor-pointer">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                        <img src={booking.property.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                      </div>
                      <div className="flex flex-col justify-center py-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                             {booking.status}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{booking.property.name}</h3>
                        <p className="text-xs text-slate-500 font-medium mt-1">
                          {booking.checkIn} — {booking.checkOut}
                        </p>
                      </div>
                    </div>
                  ))}
                  {bookings.length === 0 && (
                     <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
                        <p className="text-slate-400">No tienes viajes planeados... aún.</p>
                     </div>
                  )}
                </div>
              </div>
            )}
            
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-6 z-40 pb-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                if (selectedProperty) setSelectedProperty(null);
              }}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'text-slate-900 dark:text-white' 
                  : 'text-slate-400'
              }`}
            >
              <item.icon />
              <span className="text-[9px] font-bold tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* LIGHTBOX (MODAL DE DETALLE) CON CALENDARIO INTEGRADO */}
      {selectedProperty && (activeTab === 'explorar' || activeTab === 'vehiculos') && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setSelectedProperty(null)}
        >
          <div 
            className="bg-white dark:bg-slate-900 w-full max-w-6xl h-[90vh] md:aspect-[16/9] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300 relative border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gallery Section */}
            <div className="w-full md:w-[60%] h-[30vh] md:h-full relative bg-slate-100 dark:bg-slate-950 flex flex-col">
              <div className="flex-1 relative group">
                <img 
                  src={selectedProperty.images ? selectedProperty.images[activeImageIndex] : selectedProperty.image} 
                  className="w-full h-full object-cover" 
                  alt={selectedProperty.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6 flex justify-center md:justify-start gap-2">
                  {selectedProperty.images.map((_, idx) => (
                     <button 
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all shadow-sm ${idx === activeImageIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                     />
                  ))}
                </div>
              </div>
            </div>

            {/* Info & Calendar Section */}
            <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 relative">
              <button 
                onClick={() => setSelectedProperty(null)} 
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Icons.Close />
              </button>

              <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{selectedProperty.type}</span>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                      {selectedProperty.name}
                    </h2>
                    <p className="text-sm font-medium text-slate-500 mt-2">{selectedProperty.location} • 4.9 Estrellas</p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium line-clamp-3">
                    {selectedProperty.description}
                  </p>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-3">Lo que ofrece</h3>
                    <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {selectedProperty.amenities.slice(0, 4).map(a => (
                        <li key={a} className="text-xs font-medium text-slate-500 flex items-center gap-2">
                           <div className="w-1 h-1 rounded-full bg-slate-400"></div> {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CALENDARIO INTEGRADO AQUI */}
                  <div className="pt-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Selecciona Fechas</h3>
                    <SimpleCalendar 
                      selectedStart={startDate}
                      selectedEnd={endDate}
                      onDateSelect={(start, end) => {
                        setStartDate(start);
                        setEndDate(end);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Botón Flotante/Sticky */}
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between z-20">
                <div>
                   <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">${selectedProperty.price}</p>
                   <p className="text-xs text-slate-400 font-medium">por noche</p>
                </div>
                <button 
                  onClick={() => setActiveTab('checkout')}
                  disabled={!startDate || !endDate}
                  className="px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {startDate && endDate ? 'Continuar' : 'Elige fechas'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
