import React, { useState, useEffect, useCallback } from 'react';

const bannerSlides = [
  {
    id: 1,
    title: 'Next-Gen Flagship Smartphones',
    tagline: 'Experience ultimate power, stunning display & pro cameras.',
    badge: 'NEW ARRIVAL',
    price: 'Starting from Rs. 89,999',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&auto=format&fit=crop&q=80',
    bgGradient: 'linear-gradient(135deg, #0a2540 0%, #0078AD 100%)'
  },
  {
    id: 2,
    title: 'Titanium Performance & Style',
    tagline: 'Get exclusive discounts and official warranty on all models.',
    badge: 'SPECIAL OFFER',
    price: 'Up to 20% OFF',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80',
    bgGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
  }
];

export default function Banner({ setCurrentPage, setSelectedBrand }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 🔄 Auto slide every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? bannerSlides.length - 1 : prev - 1));
  }, []);

  const activeSlide = bannerSlides[currentSlide];

  return (
    <div style={{ position: 'relative', width: '100%', marginBottom: '24px' }}>
      <style>{`
        @keyframes fadeInSlide {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .banner-content-anim {
          animation: fadeInSlide 0.6s ease-in-out forwards;
        }
      `}</style>

      {/* Main Banner Box */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '180px', 
        borderRadius: '16px', 
        background: activeSlide.bgGradient, 
        display: 'flex', 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '20px 24px', 
        boxSizing: 'border-box', 
        overflow: 'hidden',
        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
        transition: 'background 0.5s ease-in-out'
      }}>
        
        {/* Animated Text Content */}
        <div key={`text-${currentSlide}`} className="banner-content-anim" style={{ zIndex: 2, flex: 1, paddingRight: '10px' }}>
          <span style={{ backgroundColor: 'rgba(255, 255, 255, 0.25)', color: '#ffffff', fontSize: '10px', fontWeight: '800', padding: '3px 8px', borderRadius: '12px' }}>
            {activeSlide.badge}
          </span>
          <h2 style={{ fontSize: 'clamp(16px, 4vw, 22px)', fontWeight: '800', color: '#ffffff', margin: '6px 0 4px 0', lineHeight: '1.2' }}>
            {activeSlide.title}
          </h2>
          <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#e2e8f0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {activeSlide.tagline}
          </p>
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#38bdf8', display: 'block', marginBottom: '10px' }}>{activeSlide.price}</span>
          
          <button 
            onClick={() => { setSelectedBrand('All'); setCurrentPage('products'); }}
            style={{ backgroundColor: '#fff', color: '#0078AD', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Shop Now →
          </button>
        </div>

        {/* Animated Image */}
        <div key={`img-${currentSlide}`} className="banner-content-anim" style={{ zIndex: 3, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img 
            src={activeSlide.image} 
            alt={activeSlide.title} 
            style={{ width: '120px', height: '120px', objectFit: 'contain', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.3))' }} 
          />
        </div>
      </div>

      {/*  Centered Side Arrows */}
      <button 
        onClick={handlePrev} 
        aria-label="Previous Slide"
        style={{ 
          position: 'absolute', top: '50%', left: '-12px', transform: 'translateY(-50%)', 
          backgroundColor: '#ffffff', color: '#0078AD', border: 'none', borderRadius: '50%', 
          width: '36px', height: '36px', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, lineHeight: 0 
        }}
      >
        <span style={{ fontSize: '16px', fontWeight: 'bold' }}>❮</span>
      </button>

      <button 
        onClick={handleNext} 
        aria-label="Next Slide"
        style={{ 
          position: 'absolute', top: '50%', right: '-12px', transform: 'translateY(-50%)', 
          backgroundColor: '#ffffff', color: '#0078AD', border: 'none', borderRadius: '50%', 
          width: '36px', height: '36px', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, lineHeight: 0 
        }}
      >
        <span style={{ fontSize: '16px', fontWeight: 'bold' }}>❯</span>
      </button>
    </div>
  );
}