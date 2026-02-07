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
      background: 'linear-gradient(180deg, #faf8ff 0%, #f0fdf9 100%)',
      padding: '140px 20px 80px',
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background:"rgba(61, 122, 122, 0.867)",
            //background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            padding: '10px 24px',
            borderRadius: '50px',
            marginBottom: '24px',
            boxShadow: '0 10px 30px rgba(139,92,246,0.3)'
          }}>
            <Sparkles size={18} color='#fff' />
            <span style={{ color: '#fff', fontSize: '14px', fontWeight: '700', letterSpacing: '1px' }}>
              GET IN TOUCH
            </span>
          </div>
          
          <h1 style={{
            fontSize: '56px',
            fontWeight: '800',
            background:"rgba(61, 122, 122, 0.867)",
            //background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '24px',
            fontFamily: "'Playfair Display', serif",
            lineHeight: '1.2'
          }}>
            Connect with Yogasahasra
          </h1>
          
          <p style={{
            fontSize: '19px',
            color: '#6B7280',
            maxWidth: '760px',
            margin: '0 auto',
            lineHeight: '1.8'
          }}>
            A gentle space to begin your journey toward balance, regulation, and
            sustainable wellbeing. We're here to support you every step of the way.
          </p>
        </div>

        {/* Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '50px',
          alignItems: 'start'
        }}>
          {/* Contact Info Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              { 
                icon: Mail, 
                title: 'Email Us', 
                text: 'info@yogasahasra.com',
                gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
              },
              { 
                icon: Phone, 
                title: 'Call Us', 
                text: '+1 (555) 123-YOGA',
                gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
              },
              { 
                icon: MapPin, 
                title: 'Visit Us', 
                text: 'Serenity Lane, Wellness City',
                gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  padding: '30px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.08)';
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: "rgba(61, 122, 122, 0.867)",
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                }}>
                  <item.icon size={28} color='#fff' />
                </div>
                <div>
                  <div style={{ fontSize: '15px', color: '#9ca3af', fontWeight: '600', marginBottom: '4px' }}>
                    {item.title}
                  </div>
                  <div style={{ color: '#1F2937', fontSize: '17px', fontWeight: '700' }}>
                    {item.text}
                  </div>
                </div>
              </div>
            ))}

            {/* Additional Info Card */}
            <div style={{
              background:"rgba(61, 122, 122, 0.867)",
              //background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px',
              padding: '35px',
              color: '#fff',
              marginTop: '20px'
            }}>
              <MessageCircle size={40} style={{ marginBottom: '16px' }} />
              <h3 style={{
                fontSize: '22px',
                fontWeight: '700',
                marginBottom: '12px',
                fontFamily: "'Playfair Display', serif"
              }}>
                Need Immediate Help?
              </h3>
              <p style={{
                fontSize: '15px',
                lineHeight: '1.7',
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '20px'
              }}>
                Our support team is available Monday through Friday, 9 AM - 6 PM EST.
              </p>
              <button style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(10px)',
                color: '#fff',
                padding: '14px 28px',
                borderRadius: '50px',
                fontSize: '14px',
                fontWeight: '700',
                border: '1px solid rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}>
                Chat with Us
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: '#ffffff',
            borderRadius: '28px',
            padding: '50px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            border: '1px solid rgba(0,0,0,0.05)'
          }}>
            <h3 style={{
              fontSize: '32px',
              fontWeight: '800',
              color: '#1F2937',
              marginBottom: '12px',
              fontFamily: "'Playfair Display', serif"
            }}>
              Send us a Message
            </h3>
            <p style={{
              fontSize: '15px',
              color: '#6b7280',
              marginBottom: '36px'
            }}>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '10px'
                }}>
                  Your Name *
                </label>
                <input
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: '500',
                    color: '#1f2937',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B5CF6';
                    e.target.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '10px'
                }}>
                  Email Address *
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: '500',
                    color: '#1f2937',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B5CF6';
                    e.target.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '10px'
                }}>
                  Subject *
                </label>
                <input
                  name="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: '500',
                    color: '#1f2937',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B5CF6';
                    e.target.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '10px'
                }}>
                  Message *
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
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: '500',
                    color: '#1f2937',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Inter', sans-serif",
                    resize: 'vertical',
                    minHeight: '140px'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B5CF6';
                    e.target.style.boxShadow = '0 0 0 4px rgba(139,92,246,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  //background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  padding: '18px 40px',
                  borderRadius: '50px',
                  fontSize: '16px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 15px 35px rgba(102,126,234,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 20px 45px rgba(102,126,234,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(102,126,234,0.4)';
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

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  border: '2px solid #e0e0e0',
  borderRadius: '12px',
  fontSize: '15px',
  fontWeight: '500',
  color: '#3F4A44',
  outline: 'none',
  transition: 'border 0.3s ease',
  fontFamily: "'Segoe UI', sans-serif"
};

export default ContactScreen;
             