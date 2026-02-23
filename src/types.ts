export interface Product {
  id: string;
  name: string;
  category: 'gold' | 'diamond' | 'silver';
  price: number;
  description: string;
  imageUrl: string;
}

export interface Customer {
  id: string;
  email: string;
  password: string;
  name: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Appointment {
  id: string;
  customerId: string;
  date: string;
  productId: string;
  deposit: number;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface Alert {
  id: string;
  customerId: string;
  message: string;
  read: boolean;
  createdAt: string;
}