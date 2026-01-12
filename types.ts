
export interface Property {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  location: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'client' | 'admin';
}

export interface Booking {
  id: string;
  property: Property;
  checkIn: string;
  checkOut: string;
  status: 'confirmado' | 'pendiente' | 'finalizado';
  totalPrice: number;
  serviceFee: number;
  taxes: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
