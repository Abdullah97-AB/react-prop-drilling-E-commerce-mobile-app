import React, { useState } from 'react';

function CheckoutPage({ cartItems, onClearCart, onRemoveItem, onUpdateQuantity, setCurrentPage }) {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', city: '' });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form'); // 'form' | 'review' | 'success'
  const [isPlacing, setIsPlacing] = useState(false);

  const totalPrice = cartItems.reduce((acc, item) => {
    const numericPrice = parseInt(item.price.replace(/[^\d]/g, ''), 10) || 0;
    return acc + numericPrice * (item.quantity || 1);
  }, 0);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  // ✅ Field-level validation rules
  const validate = () => {
    const newErrors = {};
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const city = formData.city.trim();
    const address = formData.address.trim();

    if (!name) {
      newErrors.name = 'Full name is required.';
    } else if (name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters.';
    } else if (!/^[A-Za-z\s.'-]+$/.test(name)) {
      newErrors.name = 'Name should only contain letters.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone) {
      newErrors.phone = 'Phone number is required.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      newErrors.phone = 'Enter a valid phone number (e.g., 03XX-XXXXXXX).';
    }

    if (!city) {
      newErrors.city = 'City is required.';
    } else if (!/^[A-Za-z\s.'-]+$/.test(city)) {
      newErrors.city = 'City should only contain letters.';
    }

    if (!address) {
      newErrors.address = 'Delivery address is required.';
    } else if (address.length < 10) {
      newErrors.address = 'Please provide a more complete address (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // validate, then move to review 
  const handleReview = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStep('review');
  };

  // user confirms from the review screen
  const handleConfirmOrder = () => {
    setIsPlacing(true);
    // processing state 
    setTimeout(() => {
      setIsPlacing(false);
      setStep('success');
      onClearCart();
    }, 600);
  };

  const inputStyle = (field) => ({
    padding: '10px 12px',
    borderRadius: '6px',
    border: `1px solid ${errors[field] ? '#dc2626' : '#cbd5e1'}`,
    outline: 'none',
    fontSize: '14px',
    width: '100%',
    boxSizing: 'border-box'
  });

  const errorText = (field) =>
    errors[field] && (
      <span style={{ color: '#dc2626', fontSize: '11px', fontWeight: '600', marginTop: '2px', display: 'block' }}>
        ⚠️ {errors[field]}
      </span>
    );

  // 🎉 SUCCESS SCREEN
  if (step === 'success') {
    return (
      <div style={{ maxWidth: '600px', margin: '40px auto', padding: '32px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
        <h2 style={{ color: '#16a34a', fontSize: '24px' }}>🎉 Order Placed Successfully!</h2>
        <p style={{ color: '#475569', margin: '12px 0 24px 0' }}>Thank you for shopping with Mobile Mart. Your order will be delivered soon.</p>
        <button onClick={() => setCurrentPage('home')} style={{ backgroundColor: '#0078AD', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          Back to Home
        </button>
      </div>
    );
  }

  // 🔍 REVIEW SCREEN 
  if (step === 'review') {
    return (
      <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 4px 0', color: '#0078AD' }}>Review Your Order</h3>
          <p style={{ margin: '0 0 20px 0', fontSize: '12px', color: '#64748b' }}>Please confirm your details before placing the order.</p>

          <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px', marginBottom: '20px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#1e293b' }}>Shipping To</h4>
            <p style={{ margin: '4px 0', fontSize: '13px', color: '#334155' }}><strong>{formData.name}</strong></p>
            <p style={{ margin: '4px 0', fontSize: '13px', color: '#334155' }}>{formData.phone}</p>
            <p style={{ margin: '4px 0', fontSize: '13px', color: '#334155' }}>{formData.address}, {formData.city}</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#1e293b' }}>Items</h4>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#475569', marginBottom: '6px' }}>
                <span>{item.name} × {item.quantity || 1}</span>
                <span style={{ fontWeight: '600', color: '#0078AD' }}>{item.price}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
              <span>Total:</span>
              <span style={{ color: '#0078AD' }}>Rs. {totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setStep('form')}
              disabled={isPlacing}
              style={{ flex: 1, backgroundColor: '#eef2f4', color: '#334155', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: isPlacing ? 'not-allowed' : 'pointer' }}
            >
              ← Edit Details
            </button>
            <button
              type="button"
              onClick={handleConfirmOrder}
              disabled={isPlacing}
              style={{ flex: 1, backgroundColor: isPlacing ? '#94a3b8' : '#16a34a', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: isPlacing ? 'not-allowed' : 'pointer' }}
            >
              {isPlacing ? 'Placing Order...' : 'Confirm & Place Order'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 📝 FORM SCREEN
  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {/* Shipping Details Form */}
      <div style={{ flex: '1 1 340px', backgroundColor: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ margin: '0 0 16px 0', color: '#0078AD' }}>Shipping Details</h3>
        <form onSubmit={handleReview} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Full Name</label>
            <input
              type="text"
              placeholder="e.g., Abcd"
              value={formData.name}
              onChange={handleChange('name')}
              style={{ ...inputStyle('name'), marginTop: '4px' }}
            />
            {errorText('name')}
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Phone Number</label>
            <input
              type="tel"
              placeholder="e.g., 0301-2345678"
              value={formData.phone}
              onChange={handleChange('phone')}
              style={{ ...inputStyle('phone'), marginTop: '4px' }}
            />
            {errorText('phone')}
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>City</label>
            <input
              type="text"
              placeholder="e.g., Islamabad/Rawalpindi"
              value={formData.city}
              onChange={handleChange('city')}
              style={{ ...inputStyle('city'), marginTop: '4px' }}
            />
            {errorText('city')}
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Full Delivery Address</label>
            <textarea
              placeholder="House #, Street, Area, Landmark..."
              rows="3"
              value={formData.address}
              onChange={handleChange('address')}
              style={{ ...inputStyle('address'), marginTop: '4px', resize: 'vertical' }}
            />
            {errorText('address')}
          </div>

          <button
            type="submit"
            style={{ backgroundColor: '#0078AD', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '6px' }}
          >
            Review Order →
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div style={{ flex: '1 1 260px', backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
        <h3 style={{ margin: '0 0 16px 0', color: '#1e293b' }}>Order Summary</h3>

        {cartItems.length === 0 ? (
          <p style={{ fontSize: '13px', color: '#64748b' }}>Your cart is empty.</p>
        ) : (
          cartItems.map(item => {
            const qty = item.quantity || 1;
            return (
              <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px', fontSize: '13px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '600', color: '#1e293b' }}>{item.name}</span>
                  <span style={{ color: '#0078AD', fontWeight: 'bold' }}>{item.price}</span>
                </div>

                {/* Quantity Controls & Remove */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, qty - 1)}
                      disabled={qty <= 1}
                      style={{ width: '22px', height: '22px', background: '#e2e8f0', border: 'none', borderRadius: '4px', cursor: qty <= 1 ? 'not-allowed' : 'pointer', fontWeight: 'bold', opacity: qty <= 1 ? 0.4 : 1 }}
                    >
                      -
                    </button>
                    <span style={{ fontWeight: 'bold', minWidth: '16px', textAlign: 'center' }}>{qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, qty + 1)}
                      style={{ width: '22px', height: '22px', background: '#0078AD', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Remove "${item.name}" from your cart?`)) {
                        onRemoveItem && onRemoveItem(item.id);
                      }
                    }}
                    style={{ backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', padding: '3px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px', marginTop: '12px' }}>
          <span>Total:</span>
          <span style={{ color: '#0078AD' }}>Rs. {totalPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
