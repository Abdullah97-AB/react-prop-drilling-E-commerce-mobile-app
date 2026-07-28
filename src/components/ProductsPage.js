import React from 'react';

const allProducts = [
  { id: 1, name: 'Samsung Galaxy S22 Ultra', currentPrice: '532,999', originalPrice: '580,000', discount: '8% OFF', brand: 'Samsung', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 2, name: 'Samsung Galaxy M13', currentPrice: '70,499', originalPrice: '80,000', discount: '12% OFF', brand: 'Samsung', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 3, name: 'Samsung Galaxy M33', currentPrice: '56,999', originalPrice: '65,000', discount: '12% OFF', brand: 'Samsung', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 4, name: 'Apple iPhone 15 Pro', currentPrice: '450,000', originalPrice: '490,000', discount: '8% OFF', brand: 'Apple', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=200&auto=format&fit=crop&q=60' },
  { id: 5, name: 'Apple iPhone 14', currentPrice: '390,000', originalPrice: '420,000', discount: '7% OFF', brand: 'Apple', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=200&auto=format&fit=crop&q=60' },
  { id: 6, name: 'Xiaomi 13T', currentPrice: '69,999', originalPrice: '80,000', discount: '13% OFF', brand: 'Xiaomi', image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=200&auto=format&fit=crop&q=60' },
  { id: 7, name: 'OnePlus 11R', currentPrice: '54,999', originalPrice: '65,000', discount: '15% OFF', brand: 'OnePlus', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&auto=format&fit=crop&q=60' },
  { id: 8, name: 'Realme 12 Pro', currentPrice: '89,999', originalPrice: '100,000', discount: '10% OFF', brand: 'Realme', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 9, name: 'Infinix Note 40 Pro', currentPrice: '54,999', originalPrice: '62,000', discount: '11% OFF', brand: 'Infinix', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 10, name: 'Tecno Camon 30', currentPrice: '49,999', originalPrice: '55,000', discount: '9% OFF', brand: 'Tecno', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 11, name: 'Vivo V30 5G', currentPrice: '129,999', originalPrice: '139,999', discount: '7% OFF', brand: 'Vivo', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 12, name: 'Oppo Reno 11 F', currentPrice: '119,999', originalPrice: '129,999', discount: '8% OFF', brand: 'Oppo', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  { id: 13, name: 'Motorola Edge 40', currentPrice: '139,999', originalPrice: '150,000', discount: '6% OFF', brand: 'Motorola', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&auto=format&fit=crop&q=60' },
  
  // 🚀 Coming Soon Mobiles Added Here
  { id: 'cs-1', name: 'Vivo Y31s 5G', currentPrice: '104,999', originalPrice: '115,000', discount: 'Coming Soon', brand: 'Vivo', image: 'https://images.priceoye.pk/vivo-y31s-5g-pakistan-priceoye-3814k.jpg', isComingSoon: true },
  { id: 'cs-2', name: 'Tecno Pova 8', currentPrice: '69,999', originalPrice: '75,000', discount: 'Coming Soon', brand: 'Tecno', image: 'https://images.priceoye.pk/tecno-pova-8-pakistan-priceoye-3814k.jpg', isComingSoon: true },
  { id: 'cs-3', name: 'Vivo Y29s', currentPrice: '54,999', originalPrice: '60,000', discount: 'Coming Soon', brand: 'Vivo', image: 'https://images.priceoye.pk/vivo-y29s-pakistan-priceoye-3814k.jpg', isComingSoon: true }
];

const brandLogos = [
  { name: 'Samsung', img: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { name: 'Apple', img: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Xiaomi', img: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
  { name: 'Realme', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Realme_logo.svg' },
  { name: 'Infinix', img: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Infinix_logo.svg' },
  { name: 'Tecno', img: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Tecno_Mobile_logo.svg' },
  { name: 'Vivo', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Vivo_mobile_logo.svg' },
  { name: 'Oppo', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/OPPO_Logo.svg' },
  { name: 'Motorola', img: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Motorola_new_logo.svg' }
];

export default function ProductsPage({ onBack, selectedBrand, setSelectedBrand, searchTerm, onAddToCart }) {
  
  const filteredBrands = brandLogos.filter(b => b.name.toLowerCase().includes((searchTerm || '').toLowerCase()));

  const filteredProducts = allProducts.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes((searchTerm || '').toLowerCase());
    
    if (searchTerm && searchTerm.trim() !== '') {
      return matchesSearch;
    }
    
    const matchesBrand = item.brand.toLowerCase() === selectedBrand.toLowerCase();
    return matchesBrand;
  });

  const handleAddToCartClick = (product) => {
    const formattedProduct = {
      ...product,
      price: product.price || `Rs. ${product.currentPrice}`,
      originalPrice: product.originalPrice ? `Rs. ${product.originalPrice}` : ''
    };
    onAddToCart(formattedProduct);
  };

  const isSearching = searchTerm && searchTerm.trim() !== '';
  const showProductsView = selectedBrand !== 'All' || isSearching;

  return (
    <div className="app-container" style={{ padding: '20px 16px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Back Button & Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button 
          onClick={!showProductsView ? onBack : () => { setSelectedBrand('All'); }} 
          style={{ background: '#eef2f4', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', color: '#0078AD' }}
        >
          {!showProductsView ? '← Back to Home' : '← Back to All Brands'}
        </button>
        <h2 style={{ fontSize: '20px', margin: 0, color: '#0078AD', fontWeight: 'bold' }}>
          {isSearching 
            ? `Search Results for "${searchTerm}"` 
            : (selectedBrand === 'All' ? 'Shop From Top Brands' : `${selectedBrand} Smartphones`)}
        </h2>
      </div>

      {/* 🔴 CASE 1: All Brands View (Spread & Large Size Cards) */}
      {!showProductsView ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '20px' }}>
          {filteredBrands.map((b) => (
            <div 
              key={b.name} 
              onClick={() => setSelectedBrand(b.name)}
              style={{ 
                cursor: 'pointer', 
                textAlign: 'center', 
                padding: '24px 16px', 
                backgroundColor: '#ffffff', 
                borderRadius: '12px', 
                border: '1px solid #e0e0e0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div style={{ width: '75px', height: '75px', marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={b.img} alt={b.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <span style={{ fontSize: '15px', color: '#1e293b', fontWeight: 'bold' }}>{b.name}</span>
            </div>
          ))}
        </div>
      ) : (
        /* 🔵 CASE 2: Products Grid */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
          {filteredProducts.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: '#888' }}>
              <p style={{ fontSize: '15px' }}>No smartphones found{isSearching ? ` for "${searchTerm}"` : ` for ${selectedBrand}`}.</p>
            </div>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} style={{ border: '1px solid #e0e0e0', borderRadius: '12px', padding: '14px', backgroundColor: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                
                {/* Badge (Discount or Coming Soon) */}
                <span style={{ 
                  position: 'absolute', 
                  top: '10px', 
                  right: '10px', 
                  backgroundColor: product.isComingSoon ? '#e11d48' : '#0078AD', 
                  color: '#fff', 
                  fontSize: '11px', 
                  padding: '3px 8px', 
                  borderRadius: '4px', 
                  fontWeight: 'bold' 
                }}>
                  {product.discount}
                </span>
                
                <div style={{ height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0 10px 0' }}>
                  <img src={product.image} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                </div>

                <div>
                  <h4 style={{ fontSize: '14px', margin: '0 0 8px 0', height: '36px', overflow: 'hidden', color: '#1e293b', lineHeight: '1.3' }}>{product.name}</h4>
                  
                  {/* Price Section */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '11px', color: product.isComingSoon ? '#e11d48' : '#64748b', fontWeight: '600' }}>
                      {product.isComingSoon ? 'Expected Price' : 'Price'}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#0078AD' }}>Rs. {product.currentPrice}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', textDecoration: 'line-through' }}>Rs. {product.originalPrice}</span>
                  </div>
                  
                  {/* Add to Cart Button */}
                  <button 
                    onClick={() => handleAddToCartClick(product)} 
                    className="btn-add-cart"
                    style={{ width: '100%', padding: '8px 0', fontSize: '12px', fontWeight: 'bold' }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}