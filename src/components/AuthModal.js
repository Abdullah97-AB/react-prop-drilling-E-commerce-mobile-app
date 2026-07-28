import React, { useState } from 'react';

function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    
    // 1. Name validation for Sign Up
    if (isSignUp && !name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    // 2. Strict Email validation using Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address (e.g., user@example.com).');
      return;
    }

    // 3. Password length validation
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    
    setSuccessMessage(`Verification code sent to ${email} (Demo Code: ${randomOtp})`);
    setErrorMessage('');
    setStep('otp');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (enteredOtp !== generatedOtp) {
      setErrorMessage('Invalid verification code. Please try again.');
      return;
    }

    const userName = isSignUp ? name : email.split('@')[0] || 'User';
    onLoginSuccess(userName);
    
    setStep('form');
    setName('');
    setEmail('');
    setPassword('');
    setEnteredOtp('');
    setErrorMessage('');
    setSuccessMessage('');
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 2000
    }}>
      <div style={{
        backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px',
        width: '100%', maxWidth: '380px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        position: 'relative'
      }}>
        <button 
          type="button"
          onClick={() => { setStep('form'); onClose(); }}
          style={{ position: 'absolute', top: '12px', right: '16px', background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#64748b' }}
        >
          ✕
        </button>

        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#0078AD', textAlign: 'center' }}>
          {step === 'otp' ? 'Verify Your Email' : (isSignUp ? 'Create Account' : 'Sign In to Mobile Mart')}
        </h2>

        {/* Error Message Box */}
        {errorMessage && (
          <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px 12px', borderRadius: '6px', fontSize: '13px', marginBottom: '14px', fontWeight: 'bold', textAlign: 'center', border: '1px solid #fca5a5' }}>
            ⚠️ {errorMessage}
          </div>
        )}

        {successMessage && (
          <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '8px 12px', borderRadius: '6px', fontSize: '11px', marginBottom: '12px', fontWeight: 'bold', textAlign: 'center' }}>
            {successMessage}
          </div>
        )}

        {step === 'form' ? (
          <form onSubmit={handleInitialSubmit} noValidate autoComplete="off" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {isSignUp && (
              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrorMessage(''); }}
                  autoComplete="off"
                  name="fullname_field"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Email Address</label>
              <input 
                type="text" 
                placeholder="example@mail.com" 
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                autoComplete="off"
                name="email_field"
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                autoComplete="new-password"
                name="password_field"
                onChange={(e) => { setPassword(e.target.value); setErrorMessage(''); }}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <button 
              type="submit" 
              style={{ backgroundColor: '#0078AD', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}
            >
              Continue
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Enter 6-Digit OTP Code</label>
              <input 
                type="text" 
                maxLength="6"
                placeholder="123456" 
                value={enteredOtp}
                onChange={(e) => { setEnteredOtp(e.target.value); setErrorMessage(''); }}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px', boxSizing: 'border-box', textAlign: 'center', fontSize: '18px', letterSpacing: '4px', fontWeight: 'bold' }}
              />
            </div>

            <button 
              type="submit" 
              style={{ backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}
            >
              Verify & Proceed
            </button>
          </form>
        )}

        {step === 'form' && (
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b', marginTop: '16px' }}>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <span 
              onClick={() => { setIsSignUp(!isSignUp); setErrorMessage(''); }} 
              style={{ color: '#0078AD', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthModal;