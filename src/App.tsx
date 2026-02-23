import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { AppointmentModal } from './components/AppointmentModal';
import { CartModal } from './components/CartModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Product } from './types';
import { initialProducts } from './data/mockData';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookAppointment = (product: Product) => {
    setSelectedProduct(product);
    setIsAppointmentModalOpen(true);
  };

  const handleAppointmentConfirm = (date: string, time: string) => {
    const deposit = selectedProduct ? selectedProduct.price * 0.01 : 0;
    alert(`
      Appointment confirmed!
      Date: ${date}
      Time: ${time}
      Deposit amount: $${deposit.toFixed(2)}
      
      In a production environment, this would proceed to payment processing.
    `);
    setIsAppointmentModalOpen(false);
  };

  const handleCartClick = () => {
    setIsCartModalOpen(true);
  };

  const handleCheckout = () => {
    setIsCartModalOpen(false);
    setIsCheckoutModalOpen(true);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar 
            onSearch={setSearchQuery}
            onCategorySelect={setSelectedCategory}
            onCartClick={handleCartClick}
          />
          
          <main className="max-w-7xl mx-auto px-4 py-8">
            {selectedCategory && (
              <h2 className="text-2xl font-bold mb-6 text-gray-800 capitalize">
                {selectedCategory} Collection
              </h2>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onBookAppointment={handleBookAppointment}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600">No products found matching your criteria.</p>
              </div>
            )}
          </main>

          {selectedProduct && (
            <AppointmentModal
              isOpen={isAppointmentModalOpen}
              onClose={() => setIsAppointmentModalOpen(false)}
              product={selectedProduct}
              onConfirm={handleAppointmentConfirm}
            />
          )}

          <CartModal
            isOpen={isCartModalOpen}
            onClose={() => setIsCartModalOpen(false)}
            onCheckout={handleCheckout}
          />

          <CheckoutModal
            isOpen={isCheckoutModalOpen}
            onClose={() => setIsCheckoutModalOpen(false)}
          />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;