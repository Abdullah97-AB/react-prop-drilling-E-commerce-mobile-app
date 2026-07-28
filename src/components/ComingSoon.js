import React from 'react';

function ComingSoon() {
  const comingSoonMobiles = [
    {
      id: 'cs-1',
      name: 'Vivo Y31s 5G',
      price: 'Rs. 104,999',
      image: 'https://images.priceoye.pk/vivo-y31s-5g-pakistan-priceoye-3814k.jpg' // Aap apni image URL yahan laga sakte hain
    },
    {
      id: 'cs-2',
      name: 'Tecno Pova 8',
      price: 'Rs. 69,999',
      image: 'https://images.priceoye.pk/tecno-pova-8-pakistan-priceoye-3814k.jpg'
    },
    {
      id: 'cs-3',
      name: 'Vivo Y29s',
      price: 'Rs. 54,999',
      image: 'https://images.priceoye.pk/vivo-y29s-pakistan-priceoye-3814k.jpg'
    }
  ];

  return (
    <section style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 16px' }}>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#475569', marginBottom: '20px' }}>
        Coming Soon Mobiles Prices 
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '20px',
        alignItems: 'center'
      }}>
        {comingSoonMobiles.map((mobile) => (
          <div 
            key={mobile.id} 
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '16px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              border: '1px solid #f1f5f9',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}
          >
            {/* Phone Image */}
            <img 
              src={mobile.image} 
              alt={mobile.name} 
              style={{ width: '120px', height: '160px', objectFit: 'contain', marginBottom: '12px' }}
              onError={(e) => {
                // Guard: prevent infinite onError loop if the fallback itself fails to load
                if (e.target.dataset.fallback === 'true') return;
                e.target.dataset.fallback = 'true';
                e.target.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
                  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="160">
                    <rect width="100%" height="100%" fill="#f1f5f9"/>
                    <text x="50%" y="50%" font-family="sans-serif" font-size="12" fill="#94a3b8" text-anchor="middle" dominant-baseline="middle">Mobile</text>
                  </svg>`
                );
              }}
            />

            {/* Mobile Name */}
            <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: '#1e293b', margin: '0 0 6px 0' }}>
              {mobile.name}
            </h3>

            {/* Expected Price Label */}
            <span style={{ fontSize: '12px', color: '#1e3a8a', fontWeight: '600', margin: 0 }}>
              Expected Price
            </span>

            {/* Price */}
            <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#1e3a8a', marginTop: '2px' }}>
              {mobile.price}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ComingSoon;