import React, { useState, useMemo, memo, useCallback } from 'react';
import Banner from './Banner'; 

const FEATURED_SMARTPHONES = [
  { id: 1, name: 'Samsung Galaxy S22 Ultra', originalPrice: 'Rs. 579,999', price: 'Rs. 532,999', brand: 'Samsung', discount: '8% OFF' },
  { id: 2, name: 'Samsung Galaxy M13', originalPrice: 'Rs. 79,999', price: 'Rs. 70,499', brand: 'Samsung', discount: '12% OFF' },
  { id: 3, name: 'Samsung Galaxy M33', originalPrice: 'Rs. 64,999', price: 'Rs. 56,999', brand: 'Samsung', discount: '12% OFF' },
  { id: 4, name: 'Apple iPhone 15 Pro', originalPrice: 'Rs. 489,000', price: 'Rs. 450,000', brand: 'Apple', discount: '8% OFF' },
  { id: 5, name: 'Apple iPhone 14', originalPrice: 'Rs. 419,000', price: 'Rs. 390,000', brand: 'Apple', discount: '7% OFF' }
];

const MOBILE_BRANDS = [
  { name: 'Samsung', img: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { name: 'Apple', img: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Xiaomi', img: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
  { name: 'OnePlus', img: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/OnePlus_logo.svg' },
  { name: 'Realme', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Realme_logo.svg' },
  { name: 'Infinix', img: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Infinix_logo.svg' },
  { name: 'Tecno', img: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Tecno_Mobile_logo.svg' },
  { name: 'Vivo', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Vivo_mobile_logo.svg' },
  { name: 'Oppo', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/OPPO_Logo.svg' }
];

const BrandCard = memo(({ brand, onSelect }) => (
  <div onClick={() => onSelect(brand.name)} style={{ textAlign: 'center', cursor: 'pointer', flexShrink: 0, width: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid #e2e8f0', marginBottom: '6px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)', boxSizing: 'border-box' }}>
      <img src={brand.img} alt={brand.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    </div>
    <span style={{ fontSize: '11px', color: '#334155', fontWeight: '600', width: '100%', textAlign: 'center' }}>{brand.name}</span>
  </div>
));

function HomePage({ onViewAll, onSelectBrand, searchTerm, onAddToCart }) {
  const [maxPrice, setMaxPrice] = useState(600000);

  // 🔍 Filter logic: Searches by Name/Brand AND Max Price
  const displayedProducts = useMemo(() => {
    return FEATURED_SMARTPHONES.filter(phone => {
      const numericPrice = parseInt(phone.price.replace(/[^\d]/g, ''), 10) || 0;
      const matchesSearch = !searchTerm || phone.name.toLowerCase().includes(searchTerm.toLowerCase()) || phone.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = numericPrice <= maxPrice;
      return matchesSearch && matchesPrice;
    });
  }, [searchTerm, maxPrice]);

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '16px', boxSizing: 'border-box' }}>
      
      {/* 🚀 Reusable Animated Banner Component */}
      <Banner setCurrentPage={onViewAll} setSelectedBrand={onSelectBrand} />

      {/* 💰 FILTER BY PRICE SECTION */}
      <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 18px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ fontWeight: 'bold', fontSize: '14px', color: '#1e293b' }}>Filter by Max Price: </span>
          <span style={{ fontWeight: 'bold', color: '#0078AD', fontSize: '14px' }}>Rs. {maxPrice.toLocaleString()}</span>
        </div>
        <input 
          type="range" min="50000" max="600000" step="10000" 
          value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} 
          style={{ width: '100%', maxWidth: '250px', cursor: 'pointer', accentColor: '#0078AD' }}
        />
      </div>

      {/* Top Brands */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '15px', margin: 0, color: '#1e293b', fontWeight: 'bold' }}>Shop From <span style={{ color: '#0078AD' }}>Top Brands</span></h3>
          <span onClick={() => onViewAll('All')} style={{ fontSize: '12px', color: '#0078AD', fontWeight: 'bold', cursor: 'pointer' }}>View All &gt;</span>
        </div>
        <div className="brand-scroll-container" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
          {MOBILE_BRANDS.map((brand) => <BrandCard key={brand.name} brand={brand} onSelect={onSelectBrand} />)}
        </div>
      </div>

      {/* 📲 Smartphones Grid */}
      <div>
        <h3 style={{ fontSize: '15px', margin: '0 0 14px 0', color: '#1e293b', fontWeight: 'bold' }}>Grab the best deal on <span style={{ color: '#0078AD' }}>Smartphones</span></h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
          {displayedProducts.length === 0 ? (
            <p style={{ fontSize: '13px', color: '#64748b' }}>No products match your price range.</p>
          ) : (
            displayedProducts.map(item => (
              <div key={item.id} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px', backgroundColor: '#fff', textAlign: 'center', position: 'relative' }}>
                <span style={{ position: 'absolute', top: '6px', right: '6px', backgroundColor: '#0078AD', color: '#fff', fontSize: '9px', padding: '2px 5px', borderRadius: '4px', fontWeight: 'bold' }}>{item.discount}</span>
                <img src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60" alt={item.name} loading="lazy" style={{ width: '100%', height: '90px', objectFit: 'contain', marginBottom: '6px' }} />
                <h4 style={{ fontSize: '12px', margin: '0 0 4px 0', height: '28px', overflow: 'hidden', color: '#1e293b', lineHeight: '1.2' }}>{item.name}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#0078AD' }}>{item.price}</span>
                  {item.originalPrice && <span style={{ fontSize: '10px', color: '#94a3b8', textDecoration: 'line-through' }}>{item.originalPrice}</span>}
                </div>
                
                <button 
                  onClick={() => onAddToCart(item)} 
                  className="btn-add-cart"
                  style={{ width: '100%', padding: '6px 0', fontSize: '11px', fontWeight: 'bold' }}
                >
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

export default memo(HomePage);