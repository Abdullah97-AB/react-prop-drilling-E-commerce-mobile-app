import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import AuthModal from './components/AuthModal';
import CustomerServicePage from './components/CustomerServicePage';
import CheckoutPage from './components/CheckoutPage';
import ComingSoon from './components/ComingSoon'; // 🚀 Added Coming Soon Component
import Footer from './components/Footer';
import './styles.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'products' | 'customer-service' | 'checkout'
  const [customerPageType, setCustomerPageType] = useState('about');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState([]);

  //  Auth Modal State & Logged-in User State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogout = () => {
    setLoggedInUser(null);
  };

  //  Pop-up Toast Notification State
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 2000);
  };

  // 🔍 Realtime Search and Auto Switch to Products Page
  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim() !== '') {
      setCurrentPage('products');
    }
  };

  const handleSelectBrand = (brandName) => {
    setSelectedBrand(brandName);
    setCurrentPage('products');
  };

  const handleAddToCart = (product) => {
    if (typeof product !== 'object' || product === null) {
      console.error("Please pass full product object to onAddToCart, got:", product);
      return;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });

    // 🛒 Trigger Notification Popup
    showToast(`🛒 "${product.name || 'Item'}" added to cart!`);
  };

  // ➖ Handle Decreasing Quantity (never removes the item — floors at 1)
  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ➕ Handle Updating Quantity directly via + / - buttons (never removes — floors at 1)
  const handleUpdateQuantity = (productId, newQty) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: Math.max(1, newQty) } : item
      )
    );
  };

  // 🗑️ Fully remove an item from the cart — used only by explicit "Remove" actions
  const handleDeleteItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '0 0 20px 0', position: 'relative' }}>
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="toast-notification">
          {toastMessage}
        </div>
      )}

      {/* Auth Modal Component */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLoginSuccess={(name) => {
          setLoggedInUser(name);
          showToast(`🎉 Welcome, ${name}!`);
        }} 
      />

      <Header 
        searchTerm={searchTerm} 
        setSearchTerm={handleSearch} 
        cartItems={cartItems}
        cartCount={totalCartCount} 
        onSelectBrand={handleSelectBrand}
        setCurrentPage={setCurrentPage}
        onRemoveFromCart={handleRemoveFromCart}
        onDeleteItem={handleDeleteItem}
        onAddToCart={handleAddToCart}
        onOpenAuth={() => setIsAuthOpen(true)}
        loggedInUser={loggedInUser}
        onLogout={handleLogout}
      />

      <main style={{ minHeight: '60vh' }}>
        {currentPage === 'home' && (
          <>
            <HomePage 
              onViewAll={handleSelectBrand} 
              onSelectBrand={handleSelectBrand}
              searchTerm={searchTerm}
              onAddToCart={handleAddToCart}
            />
            {/* 📱 Coming Soon Section below Home Page */}
            <ComingSoon />
          </>
        )}

        {currentPage === 'products' && (
          <ProductsPage 
            onBack={() => setCurrentPage('home')} 
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            searchTerm={searchTerm}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'customer-service' && (
          <CustomerServicePage 
            pageType={customerPageType} 
            onBack={() => setCurrentPage('home')} 
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage 
            cartItems={cartItems} 
            onClearCart={handleClearCart} 
            onRemoveItem={handleDeleteItem}
            onUpdateQuantity={handleUpdateQuantity}
            setCurrentPage={setCurrentPage} 
          />
        )}
      </main>

      <Footer 
        setCurrentPage={setCurrentPage} 
        setCustomerPageType={setCustomerPageType} 
      />
    </div>
  );
}