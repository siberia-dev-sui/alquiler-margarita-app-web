
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (p: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect }) => {
  const isVehicle = property.type.toLowerCase().includes('vehículo') || property.type.toLowerCase().includes('carro');

  return (
    <div 
      className="group cursor-pointer flex flex-col gap-3 transition-all duration-300"
      onClick={() => onSelect(property)}
    >
      <div className="relative aspect-[1.10] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
        <img 
          src={property.image} 
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle gradient overlay on hover only */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
        
        {/* Badge flotante minimalista */}
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-slate-900 dark:text-white shadow-sm">
          {isVehicle ? 'Auto' : 'Villa'}
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
            {property.name}
          </h3>
          <div className="flex items-center gap-1">
             <span className="text-[10px] text-slate-800 dark:text-white font-bold">★ 4.9</span>
          </div>
        </div>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
          {property.location}
        </p>
        
        <div className="pt-1 flex items-baseline gap-1">
          <span className="text-base font-bold text-slate-900 dark:text-white">
            ${property.price}
          </span>
          <span className="text-sm text-slate-500 font-normal">
            noche
          </span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
