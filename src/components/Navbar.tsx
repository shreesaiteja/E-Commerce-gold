import React, { useState } from 'react';
import { Search, ShoppingCart, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { LoginModal } from './LoginModal';

interface NavbarProps {
  onSearch: (query: string) => void;
  onCategorySelect: (category: string | null) => void;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch, onCategorySelect, onCartClick }) => {
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 
                onClick={() => onCategorySelect(null)} 
                className="text-2xl font-bold text-amber-600 cursor-pointer"
              >
                LuxeGold
              </h1>
              <div className="hidden md:flex space-x-8 ml-10">
                <button 
                  onClick={() => onCategorySelect('gold')}
                  className="text-gray-700 hover:text-amber-600"
                >
                  Gold
                </button>
                <button 
                  onClick={() => onCategorySelect('diamond')}
                  className="text-gray-700 hover:text-amber-600"
                >
                  Diamond
                </button>
                <button 
                  onClick={() => onCategorySelect('silver')}
                  className="text-gray-700 hover:text-amber-600"
                >
                  Silver
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-64 px-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-amber-600"
                  onChange={(e) => onSearch(e.target.value)}
                />
                <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
              </div>

              <div className="relative">
                <button
                  onClick={onCartClick}
                  className="text-gray-600 hover:text-amber-600"
                >
                  <ShoppingCart size={24} />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {getItemCount()}
                    </span>
                  )}
                </button>
              </div>
              
              {user ? (
                <div className="flex items-center space-x-2">
                  <UserCircle className="text-amber-600" size={24} />
                  <span className="text-sm font-medium">{user.name}</span>
                  <button
                    onClick={logout}
                    className="text-sm text-gray-600 hover:text-amber-600"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="text-gray-600 hover:text-amber-600"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};