import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Flower2 } from 'lucide-react';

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
    alert('Thank you for reaching out. We will connect with you soon.');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#FAF9F7',
      padding: '4rem 1.5rem',
      fontFamily: "'Playfair Display', serif"
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <Flower2 size={48} color="#8B9D83" style={{ marginBottom: '1rem' }} />
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '400',
          color: '#3F4A44',
          marginBottom: '0.75rem'
        }}>
          Connect with Yogasahasra
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#6B7280',
          maxWidth: '760px',
          margin: '0 auto',
          lineHeight: '1.7',
          fontFamily: "'Segoe UI', sans-serif"
        }}>
          A gentle space to begin your journey toward balance, regulation, and
          sustainable wellbeing.
        </p>
      </div>

      {/* Content */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem'
      }}>
        {/* Contact Info */}
        <div>
          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '400',
            color: '#3F4A44',
            marginBottom: '2rem'
          }}>
            Reach Us
          </h2>

          {[
            { icon: Mail, title: 'Email', text: 'info@yogasahasra.com' },
            { icon: Phone, title: 'Phone', text: '+1 (555) 123-YOGA' },
            { icon: MapPin, title: 'Location', text: 'Serenity Lane, Wellness City' }
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.25rem',
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                border: '1px solid rgba(0,0,0,0.05)',
                marginBottom: '1.25rem'
              }}
            >
              <item.icon size={22} color="#8B9D83" />
              <div>
                <div style={{ fontSize: '0.95rem', color: '#6B7280' }}>
                  {item.title}
                </div>
                <div style={{ color: '#3F4A44', fontSize: '1.05rem' }}>
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '2.5rem',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '400',
            color: '#3F4A44',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <input
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              style={{ ...inputStyle, resize: 'vertical' }}
            />

            <button
              type="submit"
              style={{
                marginTop: '1rem',
                padding: '0.9rem 2rem',
                borderRadius: '40px',
                border: 'none',
                backgroundColor: '#8B9D83',
                color: '#FFFFFF',
                fontSize: '1.05rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Closing */}
      <div style={{
        textAlign: 'center',
        marginTop: '5rem',
        fontStyle: 'italic',
        color: '#8B9D83'
      }}>
        “When intention is clear, the path reveals itself.”
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '0.9rem 1rem',
  borderRadius: '10px',
  border: '1px solid rgba(0,0,0,0.08)',
  fontSize: '1rem',
  fontFamily: "'Segoe UI', sans-serif",
  outline: 'none'
};

export default ContactScreen;
