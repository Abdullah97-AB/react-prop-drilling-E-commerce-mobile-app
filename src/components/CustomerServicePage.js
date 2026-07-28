import React from 'react';

export default function CustomerServicePage({ pageType, onBack }) {
  const contentMap = {
    about: {
      title: 'About Us',
      content: (
        <>
          <p>Welcome to <strong>Mobile Mart</strong>! We are Pakistan’s leading online mobile and smartphone store.</p>
          <p>Our mission is to provide authentic devices, genuine warranties, and the best prices across the country.</p>
        </>
      )
    },
    terms: {
      title: 'Terms & Conditions',
      content: (
        <>
          <p>Please read these terms carefully before placing an order on Mobile Mart:</p>
          <ul>
            <li>All mobile phones come with official brand/PTA approval warranty.</li>
            <li>Orders can be cancelled within 24 hours of placement.</li>
            <li>Prices are subject to market changes and PTA tax updates.</li>
          </ul>
        </>
      )
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ)',
      content: (
        <>
          <h4>Q1: How long does delivery take?</h4>
          <p>Standard delivery takes 2 to 4 business days nationwide.</p>
          
          <h4>Q2: Is Cash on Delivery (COD) available?</h4>
          <p>Yes, COD is available across Pakistan.</p>

          <h4>Q3: Are all phones PTA approved?</h4>
          <p>Yes, all devices sold on Mobile Mart are 100% PTA approved with official warranties.</p>
        </>
      )
    },
    privacy: {
      title: 'Privacy Policy',
      content: (
        <>
          <p>Your privacy is important to us. Mobile Mart ensures that your personal information remains 100% secure.</p>
          <p>We do not share your contact details or address with third parties except for delivery purposes.</p>
        </>
      )
    }
  };

  const currentData = contentMap[pageType] || contentMap.about;

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', minHeight: '60vh' }}>
      
      {/* Back Button Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
        <button 
          onClick={onBack} 
          style={{ background: '#eef2f4', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', color: '#0078AD' }}
        >
          ← Back to Home
        </button>
        <h2 style={{ fontSize: '20px', margin: 0, color: '#0078AD', fontWeight: 'bold' }}>{currentData.title}</h2>
      </div>

      {/* Page Content */}
      <div style={{ color: '#444', lineHeight: '1.8', fontSize: '14px' }}>
        {currentData.content}
      </div>

    </div>
  );
}