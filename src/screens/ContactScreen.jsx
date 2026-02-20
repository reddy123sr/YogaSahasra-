import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles, MessageCircle } from 'lucide-react';

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for reaching out! We will connect with you soon.');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      padding: '140px 20px 100px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: "rgba(61, 122, 122, 0.05)",
            padding: '12px 28px',
            borderRadius: '50px',
            marginBottom: '24px',
            border: '1px solid rgba(61, 122, 122, 0.1)'
          }}>
            <Sparkles size={18} color='var(--accent)' />
            <span style={{ color: 'var(--primary)', fontSize: '14px', fontWeight: '700', letterSpacing: '1.5px' }}>
              GET IN TOUCH
            </span>
          </div>

          <h1 style={{
            fontSize: '56px',
            fontWeight: '800',
            color: 'var(--primary)',
            marginBottom: '28px',
            lineHeight: '1.2'
          }}>
            Connect with Yogasahasra
          </h1>

          <p style={{
            fontSize: '20px',
            color: 'var(--text-light)',
            maxWidth: '760px',
            margin: '0 auto',
            lineHeight: '1.8',
            fontWeight: '300'
          }}>
            A gentle space to begin your journey toward balance, regulation, and
            sustainable wellbeing. We're here to support you every step of the way.
          </p>
        </div>

        {/* Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '60px',
          alignItems: 'start'
        }}>
          {/* Contact Info Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {[
              {
                icon: Mail,
                title: 'Email Us',
                text: 'info@yogasahasra.com',
                color: 'var(--primary)'
              },
              {
                icon: Phone,
                title: 'Call Us',
                text: '+1 (555) 123-YOGA',
                color: 'var(--primary)'
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                text: 'Serenity Lane, Wellness City',
                color: 'var(--primary)'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
                  borderRadius: '24px',
                  padding: '32px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
                  border: '1px solid rgba(0,0,0,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(61, 122, 122, 0.08)';
                  e.currentTarget.style.borderColor = 'rgba(61, 122, 122, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.03)';
                }}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'rgba(61, 122, 122, 0.05)',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.3s ease'
                }}>
                  <item.icon size={28} color='var(--primary)' />
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: 'var(--text-light)', fontWeight: '600', marginBottom: '6px', opacity: 0.7 }}>
                    {item.title}
                  </div>
                  <div style={{ color: 'var(--text-dark)', fontSize: '18px', fontWeight: '700' }}>
                    {item.text}
                  </div>
                </div>
              </div>
            ))}

            {/* Additional Info Card */}
            <div style={{
              background: 'var(--primary)',
              borderRadius: '32px',
              padding: '48px',
              color: '#fff',
              marginTop: '10px',
              boxShadow: '0 20px 50px rgba(61, 122, 122, 0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '120px',
                height: '120px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '50%'
              }} />

              <MessageCircle size={48} style={{ marginBottom: '24px', color: 'var(--accent)' }} />
              <h3 style={{
                fontSize: '26px',
                color:"white",
                fontWeight: '700',
                marginBottom: '16px',
                letterSpacing:"1px"
                //fontFamily: "'Playfair Display', serif"
              }}>
                Need Immediate Help?
              </h3>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.85)',
                marginBottom: '32px',
                fontWeight: '300'
              }}>
                Our support team is available Monday through Friday, 9 AM - 6 PM EST to assist you with any questions.
              </p>
              <button style={{
                background: 'var(--accent)',
                color: '#fff',
                padding: '16px 36px',
                borderRadius: '50px',
                fontSize: '15px',
                fontWeight: '700',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--accent-dark)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--accent)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                Chat with Us
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: '#ffffff',
            borderRadius: '32px',
            padding: '60px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
            border: '1px solid rgba(0,0,0,0.02)'
          }}>
            <h3 style={{
              fontSize: '36px',
              fontWeight: '800',
              color: 'var(--primary)',
              marginBottom: '16px'
            }}>
              Send us a Message
            </h3>
            <p style={{
              fontSize: '16px',
              color: 'var(--text-light)',
              marginBottom: '40px',
              fontWeight: '300'
            }}>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--text-dark)',
                    marginBottom: '12px',
                    letterSpacing: '0.5px'
                  }}>
                    YOUR NAME
                  </label>
                  <input
                    name="name"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '18px 24px',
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

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--text-dark)',
                    marginBottom: '12px',
                    letterSpacing: '0.5px'
                  }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '18px 24px',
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
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  SUBJECT
                </label>
                <input
                  name="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '18px 24px',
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

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '700',
                  color: 'var(--text-dark)',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  YOUR MESSAGE
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '18px 24px',
                    border: '1.5px solid #f0f0f5',
                    borderRadius: '16px',
                    fontSize: '15px',
                    color: 'var(--text-dark)',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    background: '#fafafc',
                    resize: 'vertical',
                    minHeight: '160px'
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

              <button
                type="submit"
                style={{
                  background: 'var(--primary)',
                  color: '#fff',
                  padding: '20px 48px',
                  borderRadius: '50px',
                  fontSize: '17px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 30px rgba(61, 122, 122, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  marginTop: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.background = 'var(--primary-dark)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(61, 122, 122, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'var(--primary)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(61, 122, 122, 0.15)';
                }}
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactScreen;
