import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebaseCongfig';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, UserPlus } from 'lucide-react';

const SignupScreen = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Store additional user data in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email: formData.email,
        createdAt: new Date(),
        uid: user.uid
      });

      navigate('/');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '140px 20px 80px',
    }}>
      <div style={{
        maxWidth: '480px',
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '32px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.05)',
        padding: '60px',
        border: '1px solid rgba(0, 0, 0, 0.02)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            background: 'rgba(61, 122, 122, 0.05)',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}>
            <Sparkles size={32} color="var(--primary)" />
          </div>
          <h2 style={{
            margin: '0 0 12px 0',
            fontSize: '36px',
            fontWeight: '800',
            color: 'var(--primary)',
          }}>
            Begin Your Journey
          </h2>
          <p style={{
            margin: '0',
            fontSize: '16px',
            color: 'var(--text-light)',
            fontWeight: '300'
          }}>
            Join our yoga community and discover inner peace
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {error && (
            <div style={{
              backgroundColor: '#fff4f4',
              border: '1px solid rgba(220, 38, 38, 0.1)',
              color: '#dc2626',
              padding: '16px',
              borderRadius: '16px',
              fontSize: '14px',
              textAlign: 'center',
              fontWeight: '500'
            }}>
              {error}
            </div>
          )}

          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '700',
              color: 'var(--text-dark)',
              marginBottom: '10px',
              letterSpacing: '0.5px'
            }}>
              EMAIL ADDRESS
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color="var(--text-light)" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '18px 20px 18px 52px',
                  border: '1.5px solid #f0f0f5',
                  borderRadius: '16px',
                  fontSize: '15px',
                  color: 'var(--text-dark)',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  background: '#fafafc'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary)';
                  e.target.style.background = '#fff';
                  e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#f0f0f5';
                  e.target.style.background = '#fafafc';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '700',
              color: 'var(--text-dark)',
              marginBottom: '10px',
              letterSpacing: '0.5px'
            }}>
              PASSWORD
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-light)" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '18px 20px 18px 52px',
                  border: '1.5px solid #f0f0f5',
                  borderRadius: '16px',
                  fontSize: '15px',
                  color: 'var(--text-dark)',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  background: '#fafafc'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary)';
                  e.target.style.background = '#fff';
                  e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#f0f0f5';
                  e.target.style.background = '#fafafc';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '700',
              color: 'var(--text-dark)',
              marginBottom: '10px',
              letterSpacing: '0.5px'
            }}>
              CONFIRM PASSWORD
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-light)" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '18px 20px 18px 52px',
                  border: '1.5px solid #f0f0f5',
                  borderRadius: '16px',
                  fontSize: '15px',
                  color: 'var(--text-dark)',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  background: '#fafafc'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary)';
                  e.target.style.background = '#fff';
                  e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#f0f0f5';
                  e.target.style.background = '#fafafc';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '20px',
              background: loading ? '#e5e7eb' : 'var(--accent)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '17px',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: loading ? 'none' : '0 10px 30px rgba(0, 0, 0, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '12px'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.background = 'var(--accent-dark)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.25)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'var(--accent)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
              }
            }}
          >
            {loading ? 'Creating Account...' : (
              <>
                <UserPlus size={20} />
                Begin Your Journey
              </>
            )}
          </button>

          <div style={{ textAlign: 'center', marginTop: '12px' }}>
            <span style={{
              fontSize: '15px',
              color: 'var(--text-light)',
              fontWeight: '300'
            }}>
              Already part of our community?{' '}
              <Link to="/login" style={{
                fontWeight: '700',
                color: 'var(--primary)',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
                onMouseEnter={(e) => e.target.style.color = 'var(--primary-dark)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--primary)'}
              >
                Sign in
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupScreen;
