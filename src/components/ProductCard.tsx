import React, { useState } from 'react';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onBookAppointment: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onBookAppointment }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [showDetails, setShowDetails] = useState(false);

  const handleBookClick = () => {
    if (!user) {
      alert('Please login to book an appointment');
      return;
    }
    onBookAppointment(product);
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(product.id);
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform hover:scale-105"
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {showDetails && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <p className="text-white text-center px-4">
              Click to book an appointment and view this piece in person
            </p>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-amber-600 font-bold">${product.price.toLocaleString()}</span>
          <div className="space-x-2">
            <button
              onClick={handleAddToCart}
              className="bg-gray-100 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBookClick}
              className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700 transition-colors"
            >
              Book Appointment
            </button>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-500">
          <p>1% deposit required: ${(product.price * 0.01).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};