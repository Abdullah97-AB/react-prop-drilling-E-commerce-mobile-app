import React, { useState } from 'react';

export default function Footer({ setCurrentPage, setCustomerPageType }) {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  // Helper Function for Navigation
  const handleNavClick = (type) => {
    setCustomerPageType(type);
    setCurrentPage('customer-service');
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top
  };

  return (
    <footer style={{ backgroundColor: '#0587bb', color: '#ffffff', paddingTop: '30px', paddingBottom: '20px', fontFamily: 'sans-serif' }}>
      <div className="app-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        
        {/* Top Footer Section */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '30px', marginBottom: '30px' }}>
          
          {/* Brand & Contact Us */}
          <div style={{ flex: '1 1 250px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 16px 0', color: '#fff' }}>Mobile Mart</h2>
            
            <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '10px', textDecoration: 'underline' }}>Contact Us</h4>
            
            <p style={{ margin: '6px 0', fontSize: '13px' }}>
              WhatsApp: <a href="https://wa.me/9231233456734" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}>+92314-524-1543</a>
            </p>

            <p style={{ margin: '6px 0 16px 0', fontSize: '13px' }}>
              Call Us: <a href="tel:+12029152132" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}>+1 202-915-2132</a>
            </p>

            <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>Download App</h4>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => alert('Mobile Mart App Store link will be available soon!')} style={{ backgroundColor: '#000', color: '#fff', border: '1px solid #000', padding: '6px 12px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}>
                App Store
              </button>
              <button onClick={() => alert('Mobile Mart Google Play Store link will be available soon!')} style={{ backgroundColor: '#000', color: '#fff', border: '1px solid #000', padding: '6px 12px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}>
                Google Play
              </button>
            </div>
          </div>

          {/* Customer Services Links (New Page Navigation) */}
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '12px', textDecoration: 'underline' }}>Customer Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '13px', lineHeight: '2.2' }}>
              <li>
                <span onClick={() => handleNavClick('about')} style={{ cursor: 'pointer', opacity: 0.9 }}>About Us</span>
              </li>
              <li>
                <span onClick={() => handleNavClick('terms')} style={{ cursor: 'pointer', opacity: 0.9 }}>Terms & Conditions</span>
              </li>
              <li>
                <span onClick={() => handleNavClick('faq')} style={{ cursor: 'pointer', opacity: 0.9 }}>FAQ</span>
              </li>
              <li>
                <span onClick={() => handleNavClick('privacy')} style={{ cursor: 'pointer', opacity: 0.9 }}>Privacy Policy</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Interactive "Discover More" Section */}
        <div style={{ backgroundColor: '#f0f5ff', color: '#333', borderRadius: '8px', overflow: 'hidden', marginBottom: '30px' }}>
          <div style={{ padding: '12px 16px', backgroundColor: '#e8f0fe', fontWeight: 'bold', color: '#1a365d', fontSize: '14px' }}>
            Discover more
          </div>

          <div style={{ borderBottom: '1px solid #e0e0e0' }}>
            <div onClick={() => toggleSection('equipment')} style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#fff', fontSize: '13px', color: '#333' }}>
              <span>Communications Equipment</span>
              <span style={{ fontSize: '12px', color: '#666' }}>{openSection === 'equipment' ? 'v' : '>'}</span>
            </div>
            {openSection === 'equipment' && (
              <div style={{ padding: '10px 20px', backgroundColor: '#fafafa', fontSize: '12px', color: '#555', lineHeight: '1.8' }}>
                • Walkie Talkies & Transceivers<br />
                • Wireless Routers & Modems<br />
                • Signal Boosters & Antennas
              </div>
            )}
          </div>

          <div style={{ borderBottom: '1px solid #e0e0e0' }}>
            <div onClick={() => toggleSection('phones')} style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#fff', fontSize: '13px', color: '#333' }}>
              <span>Phones</span>
              <span style={{ fontSize: '12px', color: '#666' }}>{openSection === 'phones' ? 'v' : '>'}</span>
            </div>
            {openSection === 'phones' && (
              <div style={{ padding: '10px 20px', backgroundColor: '#fafafa', fontSize: '12px', color: '#555', lineHeight: '1.8' }}>
                • Flagship Smartphones (Apple, Samsung)<br />
                • Budget Mid-Rangers (Infinix, Tecno, Realme)<br />
                • Button/Feature Phones (Nokia, Digit)
              </div>
            )}
          </div>

          <div>
            <div onClick={() => toggleSection('updates')} style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#fff', fontSize: '13px', color: '#333' }}>
              <span>Daily price updates</span>
              <span style={{ fontSize: '12px', color: '#666' }}>{openSection === 'updates' ? 'v' : '>'}</span>
            </div>
            {openSection === 'updates' && (
              <div style={{ padding: '10px 20px', backgroundColor: '#fafafa', fontSize: '12px', color: '#555', lineHeight: '1.8' }}>
                📢 <i>Prices are updated every 24 hours based on official local market rates and PTA tax rates.</i>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '15px', textAlign: 'center', fontSize: '12px', color: '#e0f2fe' }}>
          Copyright © 2026 www.mobilemart.com.pk. Mobile Mart Pakistan All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}