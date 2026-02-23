import React, { createContext, useContext, useState, useEffect } from 'react';
import { Customer } from '../types';

interface AuthContextType {
  user: Customer | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (customer: Omit<Customer, 'id'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Customer | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, password: string) => {
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const customer = customers.find((c: Customer) => c.email === email && c.password === password);
    
    if (customer) {
      setUser(customer);
      localStorage.setItem('user', JSON.stringify(customer));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = (customerData: Omit<Customer, 'id'>) => {
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const newCustomer = {
      ...customerData,
      id: crypto.randomUUID(),
    };
    customers.push(newCustomer);
    localStorage.setItem('customers', JSON.stringify(customers));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};