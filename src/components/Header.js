import React, { useState } from 'react';

// 📱 Sample Search Database
const allSearchProducts = [
  { id: 1, name: 'Apple iPhone 11', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&auto=format&fit=crop&q=60' },
  { id: 2, name: 'Apple iPhone 11 Pro', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&auto=format&fit=crop&q=60' },
  { id: 3, name: 'Apple iPhone 11 Pro Max', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&auto=format&fit=crop&q=60' },
  { id: 4, name: 'Apple iPhone 12', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&auto=format&fit=crop&q=60' },
  { id: 5, name: 'Apple iPhone 12 Max', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&auto=format&fit=crop&q=60' },
  { id: 6, name: 'Samsung Galaxy S22 Ultra', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=100&auto=format&fit=crop&q=60' },
  { id: 7, name: 'Vivo Y31s 5G', image: 'https://images.priceoye.pk/vivo-y31s-5g-pakistan-priceoye-3814k.jpg' },
  { id: 8, name: 'Tecno Pova 8', image: 'https://images.priceoye.pk/tecno-pova-8-pakistan-priceoye-3814k.jpg' }
];

function Header({ 
  searchTerm, 
  setSearchTerm, 
  cartItems = [], 
  cartCount = 0, 
  onSelectBrand, 
  setCurrentPage, 
  onRemoveFromCart, 
  onAddToCart,
  onOpenAuth,
  loggedInUser,
  onLogout,
  onDeleteItem
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  // ⌨ Keyboard Navigation State (-1 means no item highlighted yet)
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setSelectedIndex(-1); // Reset index on new typing
  };

  const handleLogoClick = () => {
    setSearchTerm('');
    setCurrentPage('home');
    setSelectedIndex(-1);
  };

  const totalPrice = cartItems.reduce((acc, item) => {
    const numericPrice = parseInt(item.price.replace(/[^\d]/g, ''), 10) || 0;
    return acc + numericPrice * (item.quantity || 1);
  }, 0);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  // 🔍 Filter matching search suggestions
  const matchedSuggestions = (searchTerm || '').trim() === '' ? [] : allSearchProducts.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ⌨️ Handle Arrow Keys and Enter Key Navigation
  const handleKeyDown = (e) => {
    if (matchedSuggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => 
        prev < matchedSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => 
        prev > 0 ? prev - 1 : matchedSuggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < matchedSuggestions.length) {
        const selectedItem = matchedSuggestions[selectedIndex];
        setSearchTerm(selectedItem.name);
        onSelectBrand('All'); // 👈 برانڈ کو All کر دیا تاکہ سرچ رزلٹ میں رکاوٹ نہ آئے
        setCurrentPage('products');
        setIsSearchFocused(false);
        setSelectedIndex(-1);
      }
    }
  };

  return (
    <header style={{ 
      width: '100%', 
      backgroundColor: '#ffffff', 
      borderBottom: '1px solid #e2e8f0', 
      position: 'sticky', 
      top: 0, 
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '12px 16px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        gap: '16px',
        boxSizing: 'border-box'
      }}>
        
        {/* 🍔 MENU & LOGO */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}
            aria-label="Toggle Menu"
          >
            <span style={{ width: '20px', height: '2px', backgroundColor: '#0078AD', borderRadius: '2px' }}></span>
            <span style={{ width: '15px', height: '2px', backgroundColor: '#0078AD', borderRadius: '2px' }}></span>
            <span style={{ width: '20px', height: '2px', backgroundColor: '#0078AD', borderRadius: '2px' }}></span>
          </button>

          <div onClick={handleLogoClick} style={{ cursor: 'pointer', userSelect: 'none' }}>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#0078AD', letterSpacing: '-0.5px' }}>
              Mobile <span style={{ color: '#0f172a' }}>Mart</span>
            </h1>
          </div>

          {isMenuOpen && (
            <div style={{
              position: 'absolute', top: '40px', left: '0', backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              width: '180px', zIndex: 1100, overflow: 'hidden'
            }}>
              <div onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }} style={{ padding: '10px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', borderBottom: '1px solid #f1f5f9' }}>🏠 Home</div>
              <div onClick={() => { onSelectBrand('All'); setIsMenuOpen(false); }} style={{ padding: '10px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', borderBottom: '1px solid #f1f5f9' }}>📱 All Products</div>
              <div onClick={() => { setCurrentPage('customer-service'); setIsMenuOpen(false); }} style={{ padding: '10px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>🎧 Customer Support</div>
            </div>
          )}
        </div>

        {/* 🔍 SEARCH BAR WITH KEYBOARD NAVIGATION */}
        <div style={{ flex: 1, maxWidth: '500px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', color: '#94a3b8', fontSize: '14px', pointerEvents: 'none', zIndex: 2 }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search mobiles, brands and more..." 
              value={searchTerm || ''}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              style={{
                width: '100%', padding: '10px 16px 10px 36px', borderRadius: '8px',
                border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontSize: '13px',
                outline: 'none', color: '#334155', boxSizing: 'border-box'
              }}
            />
          </div>

          {/* 📋 LIVE SEARCH SUGGESTIONS DROPDOWN */}
          {isSearchFocused && matchedSuggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#fff',
              border: '1px solid #cbd5e1',
              borderRadius: '0 0 8px 8px',
              boxShadow: '0 12px 25px rgba(0,0,0,0.15)',
              zIndex: 1200,
              marginTop: '4px',
              maxHeight: '320px',
              overflowY: 'auto'
            }}>
              <div style={{ padding: '6px 12px', fontSize: '11px', fontWeight: 'bold', color: '#64748b', backgroundColor: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
                DEVICES (Use Arrow Keys & Enter)
              </div>

              {matchedSuggestions.map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => {
                    setSearchTerm(item.name);
                    onSelectBrand('All'); // 👈 یہاں بھی آن کلک پر برانڈ کو All کر دیا
                    setCurrentPage('products');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 12px',
                    borderBottom: '1px solid #f8fafc',
                    cursor: 'pointer',
                    backgroundColor: index === selectedIndex ? '#e2e8f0' : '#fff',
                    transition: 'background 0.1s'
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <img src={item.image} alt={item.name} style={{ width: '30px', height: '40px', objectFit: 'contain' }} />
                  <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#1e293b' }}>{item.name}</span>
                </div>
              ))}

              <div 
                onClick={() => {
                  onSelectBrand('All');
                  setCurrentPage('products');
                }}
                style={{
                  padding: '10px',
                  textAlign: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: '#0078AD',
                  backgroundColor: '#f8fafc',
                  cursor: 'pointer',
                  borderTop: '1px solid #e2e8f0'
                }}
              >
                MORE SEARCH RESULTS
              </div>
            </div>
          )}
        </div>

        {/* 👤 AUTHENTICATION & 🛒 CART */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative' }}>
          
          {loggedInUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>
              <span style={{ fontSize: '16px', color: '#0078AD' }}>👤</span>
              <span>Hi, {loggedInUser}</span>
              <button onClick={onLogout} style={{ border: 'none', background: 'none', color: '#ef4444', fontSize: '11px', cursor: 'pointer', marginLeft: '4px' }}>(Logout)</button>
            </div>
          ) : (
            <div 
              onClick={onOpenAuth}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#334155' }}
            >
              <span style={{ fontSize: '16px', color: '#0078AD' }}>👤</span>
              <span>Sign Up/Sign In</span>
            </div>
          )}

          <span style={{ width: '1px', height: '20px', backgroundColor: '#cbd5e1' }}></span>

          {/* CART ICON & DROPDOWN */}
          <div 
            onClick={() => setIsCartOpen(!isCartOpen)}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', userSelect: 'none' }}
          >
            <div style={{ position: 'relative' }}>
              <span style={{ fontSize: '18px', color: '#0078AD' }}>🛒</span>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-6px', right: '-8px', backgroundColor: '#ef4444',
                  color: '#fff', fontSize: '10px', fontWeight: 'bold', borderRadius: '10px',
                  padding: '1px 5px', minWidth: '14px', textAlign: 'center'
                }}>
                  {cartCount}
                </span>
              )}
            </div>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#334155' }}>Cart</span>
          </div>

          {/* 🛒 CART DROPDOWN */}
          {isCartOpen && (
            <div style={{
              position: 'absolute', top: '40px', right: 0, backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1', borderRadius: '12px', boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
              width: '310px', maxHeight: '400px', overflowY: 'auto', padding: '16px', zIndex: 1100
            }}>
              <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#1e293b', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                Your Cart ({cartCount})
              </h4>

              {cartItems.length === 0 ? (
                <p style={{ fontSize: '12px', color: '#64748b', textAlign: 'center', margin: '20px 0' }}>Your cart is empty.</p>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '12px' }}>
                    {cartItems.map((item) => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f8fafc', paddingBottom: '6px' }}>
                        <div>
                          <p style={{ margin: 0, fontSize: '12px', fontWeight: 'bold', color: '#334155' }}>{item.name}</p>
                          <span style={{ fontSize: '11px', color: '#0078AD' }}>{item.price} x {item.quantity}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <button
                            onClick={() => onRemoveFromCart(item.id)}
                            disabled={item.quantity <= 1}
                            style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: '4px', cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer', padding: '2px 6px', opacity: item.quantity <= 1 ? 0.4 : 1 }}
                          >
                            -
                          </button>
                          <button onClick={() => onAddToCart(item)} style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: '4px', cursor: 'pointer', padding: '2px 6px' }}>+</button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Remove "${item.name}" from your cart?`)) {
                                onDeleteItem && onDeleteItem(item.id);
                              }
                            }}
                            title="Remove item"
                            style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px 4px', fontSize: '13px' }}
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 'bold' }}>Total:</span>
                    <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#0078AD' }}>Rs. {totalPrice.toLocaleString()}</span>
                  </div>

                  <button 
                    onClick={handleCheckoutClick}
                    style={{ 
                      width: '100%', 
                      marginTop: '12px', 
                      backgroundColor: '#0078AD', 
                      color: '#fff', 
                      border: 'none', 
                      padding: '8px 0', 
                      borderRadius: '6px', 
                      fontSize: '12px', 
                      fontWeight: 'bold', 
                      cursor: 'pointer' 
                    }}
                  >
                    Checkout
                  </button>
                </>
              )}
            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Header;