import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BagPage from './pages/BagPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import CartDrawer from './components/layout/CartDrawer';
import { getCart } from './api';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Function to refresh cart count from API
  const updateCartCount = async () => {
    try {
      const data = await getCart();
      const count = data.items.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.error('Failed to update cart count:', error);
    }
  };

  // Smart cart update handler that can optionally trigger the slide-over drawer
  const handleCartUpdate = (shouldOpenDrawer = false) => {
    updateCartCount();
    if (shouldOpenDrawer === true) {
      setIsCartOpen(true);
    }
  };

  // Fetch initial cart count on mount
  useEffect(() => {
    updateCartCount();
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
        
        {/* Main Content Area */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route 
              path="/product/:id" 
              element={<ProductDetailPage onCartUpdate={handleCartUpdate} />} 
            />
            <Route 
              path="/bag" 
              element={<BagPage onCartUpdate={handleCartUpdate} />} 
            />
            <Route 
              path="/checkout" 
              element={<CheckoutPage onCartUpdate={handleCartUpdate} />} 
            />
            <Route 
              path="/orders" 
              element={<OrdersPage />} 
            />
          </Routes>
        </div>

        <Footer />

        {/* Global Cart Drawer Overlay */}
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          onCartUpdate={updateCartCount} 
        />
      </div>
    </Router>
  );
}

export default App;

