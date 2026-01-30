import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
      color: '#ffffff',
      padding: '3rem 0 1rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Brand Section */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1rem'
            }}>
              <div style={{
                width: '3rem',
                height: '3rem',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(16, 185, 129, 0.3)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🧘‍♀️</span>
              </div>
              <span style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                fontFamily: "'Playfair Display', serif"
              }}>
                YogaSahasra
              </span>
            </div>
            <p style={{
              color: '#d1fae5',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}>
              Embark on your wellness journey with our comprehensive yoga programs,
              meditation sessions, and holistic wellness practices.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              {/* Social Media Icons */}
              <a href="#" style={{
                color: '#10b981',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#10b981';
                e.target.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = '#10b981';
              }}
              >
                📘
              </a>
              <a href="#" style={{
                color: '#10b981',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#10b981';
                e.target.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = '#10b981';
              }}
              >
                📷
              </a>
              <a href="#" style={{
                color: '#10b981',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#10b981';
                e.target.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = '#10b981';
              }}
              >
                🐦
              </a>
              <a href="#" style={{
                color: '#10b981',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#10b981';
                e.target.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = '#10b981';
              }}
              >
                💼
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#10b981'
            }}>
              Quick Links
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                { name: 'Home', to: '/' },
                { name: 'Programs', to: '/courses' },
                { name: 'About Us', href: '#about' },
                { name: 'Workshops', href: '#method' },
                { name: 'Blog', href: '/blog' }
              ].map((link) => (
                <li key={link.name} style={{ marginBottom: '0.5rem' }}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      style={{
                        color: '#d1fae5',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.color = '#10b981'}
                      onMouseLeave={(e) => e.target.style.color = '#d1fae5'}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      style={{
                        color: '#d1fae5',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.color = '#10b981'}
                      onMouseLeave={(e) => e.target.style.color = '#d1fae5'}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#10b981'
            }}>
              Our Services
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                'Hatha Yoga',
                'Vinyasa Flow',
                'Meditation Classes',
                'Wellness Workshops',
                'Private Sessions',
                'Online Programs'
              ].map((service) => (
                <li key={service} style={{
                  color: '#d1fae5',
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem'
                }}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#10b981'
            }}>
              Get in Touch
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#d1fae5'
              }}>
                <span>📍</span>
                <span style={{ fontSize: '0.875rem' }}>
                  123 Wellness Street<br />
                  Yoga City, YC 12345
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#d1fae5'
              }}>
                <span>📞</span>
                <span style={{ fontSize: '0.875rem' }}>
                  +1 (555) 123-YOGA
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#d1fae5'
              }}>
                <span>✉️</span>
                <span style={{ fontSize: '0.875rem' }}>
                  hello@yogasahasra.com
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          borderTop: '1px solid rgba(16, 185, 129, 0.2)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{
            color: '#a7f3d0',
            fontSize: '0.875rem',
            margin: 0
          }}>
            © {new Date().getFullYear()} YogaSahasra. All rights reserved.
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <a href="#" style={{
              color: '#a7f3d0',
              textDecoration: 'none',
              fontSize: '0.875rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#10b981'}
            onMouseLeave={(e) => e.target.style.color = '#a7f3d0'}
            >
              Privacy Policy
            </a>
            <a href="#" style={{
              color: '#a7f3d0',
              textDecoration: 'none',
              fontSize: '0.875rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#10b981'}
            onMouseLeave={(e) => e.target.style.color = '#a7f3d0'}
            >
              Terms of Service
            </a>
            <a href="#" style={{
              color: '#a7f3d0',
              textDecoration: 'none',
              fontSize: '0.875rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#10b981'}
            onMouseLeave={(e) => e.target.style.color = '#a7f3d0'}
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;