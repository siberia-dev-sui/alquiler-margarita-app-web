
import { Property, Booking, User } from './types';

export const PROPERTIES: Property[] = [
  // Alojamientos
  {
    id: '1',
    name: 'Aguamar',
    type: 'Apartamento Premium',
    price: 150,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Elegante apartamento con vista al mar y acabados de primera clase.',
    amenities: ['Piscina Infinita', 'WiFi 6G', 'Seguridad 24/7', 'Parking Privado'],
    location: 'Pampatar'
  },
  {
    id: '2',
    name: 'Bahía Mágica',
    type: 'Villa de Lujo',
    price: 350,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Increíble villa frente al mar con múltiples terrazas y muelle privado.',
    amenities: ['Jacuzzi', 'Chef Privado', 'Muelle', 'Vista al Mar'],
    location: 'Juan Griego'
  },
  {
    id: '3',
    name: 'Los Geranios A',
    type: 'Suite Ejecutiva',
    price: 120,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1505693314120-0d4438699b96?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Suite moderna y minimalista ideal para nómadas digitales y parejas.',
    amenities: ['Gimnasio', 'Área Coworking', 'Sauna', 'Smart Home'],
    location: 'Porlamar'
  },
  {
    id: '4',
    name: 'Los Geranios B',
    type: 'Suite Ejecutiva',
    price: 140,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Espaciosa suite con balcón privado y diseño contemporáneo de autor.',
    amenities: ['Aire Central', 'Smart TV 75"', 'Cava de Vinos'],
    location: 'Porlamar'
  },
  
  // Vehículos (Nuevos)
  {
    id: 'v1',
    name: 'Toyota Fortuner GR',
    type: 'SUV Blindada (Vehículo)',
    price: 180,
    image: 'https://images.unsplash.com/photo-1594248408162-27e2b6646389?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1594248408162-27e2b6646389?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1631584852088-750567a57a8a?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'La camioneta perfecta para recorrer la isla con total seguridad y confort VIP. Blindaje Nivel 3.',
    amenities: ['Blindaje N3', 'Chofer Opcional', 'GPS Satelital', 'Seguro Full'],
    location: 'Entrega Aeropuerto'
  },
  {
    id: 'v2',
    name: 'Jeep Wrangler Rubicon',
    type: '4x4 Convertible (Vehículo)',
    price: 140,
    image: 'https://images.unsplash.com/photo-1627917290906-8149e910f52b?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1627917290906-8149e910f52b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1522858739667-27a94d934273?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Aventura al aire libre para ir a las playas más lejanas de Macanao con estilo.',
    amenities: ['Techo Desmontable', 'Sistema de Sonido Alpine', 'Nevera Portátil'],
    location: 'Porlamar'
  },
  {
    id: 'v3',
    name: 'Mustang GT Convertible',
    type: 'Deportivo (Vehículo)',
    price: 200,
    image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Siente la brisa del caribe en este deportivo americano clásico y potente.',
    amenities: ['Descapotable', 'Motor V8', 'Asientos de Cuero', 'Bluetooth Premium'],
    location: 'Pampatar'
  },
  {
    id: 'v4',
    name: 'Tesla Model Y',
    type: 'SUV Eléctrica (Vehículo)',
    price: 160,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Tecnología y silencio. La forma más moderna de moverse por Margarita.',
    amenities: ['Autopilot', 'Carga Incluida', 'Techo Panorámico', 'Pantalla 15"'],
    location: 'Costa Azul'
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alejandro Martínez',
  email: 'alejandro@ejemplo.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  role: 'client'
};

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    property: PROPERTIES[0],
    checkIn: '2025-05-10',
    checkOut: '2025-05-15',
    status: 'confirmado',
    totalPrice: 750,
    serviceFee: 45,
    taxes: 12
  }
];
