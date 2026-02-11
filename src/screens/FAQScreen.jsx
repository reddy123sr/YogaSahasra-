import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const FAQScreen = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Are Yogasahasra programs suitable for beginners?",
      answer: "Yes. All sessions are gently guided with clear instructions and suitable modifications. Our Regulate & Restore™ method is designed to be accessible to women at all stages of their wellness journey."
    },
    {
      question: "Are the sessions conducted live?",
      answer: "Yes. Sessions are conducted live to ensure mindful guidance and safety. We believe real-time interaction is crucial for effective yoga therapy and personalized support."
    },
    {
      question: "Can I join from anywhere?",
      answer: "Yes. Yogasahasra programs are accessible online from anywhere in the world. All you need is a stable internet connection and a quiet space for your practice."
    },
    {
      question: "Is Yogasahasra only for women with health concerns?",
      answer: "No. While we specialize in root-cause healing for hormonal and lifestyle issues, the Regulate & Restore™ Method supports overall balance, vitality, and wellbeing for all women."
    },
    {
      question: "What equipment do I need?",
      answer: "A basic yoga mat is recommended. For some sessions, we may suggest using common household items like cushions or blankets to support your practice and ensure comfort."
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      padding: '120px 1.5rem 80px',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 5rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '64px',
          height: '64px',
          background: 'rgba(61, 122, 122, 0.05)',
          borderRadius: '20px',
          marginBottom: '24px'
        }}>
          <Sparkles size={32} color="var(--primary)" />
        </div>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          color: 'var(--primary)',
          marginBottom: '1rem',
          lineHeight: '1.2'
        }}>
          Frequently Asked Questions
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text-light)',
          fontWeight: '300',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Everything you need to know about our signature Regulate & Restore™ programs and how to begin your journey.
        </p>
      </div>

      {/* FAQ Items */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              style={{
                backgroundColor: isOpen ? '#fafafc' : '#FFFFFF',
                borderRadius: '24px',
                padding: '1.75rem 2rem',
                cursor: 'pointer',
                border: isOpen ? '1px solid rgba(61, 122, 122, 0.1)' : '1px solid rgba(0,0,0,0.03)',
                boxShadow: isOpen ? '0 10px 30px rgba(0,0,0,0.02)' : '0 4px 12px rgba(0,0,0,0.01)',
                transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => {
                if (!isOpen) e.currentTarget.style.borderColor = 'rgba(61, 122, 122, 0.1)';
              }}
              onMouseLeave={(e) => {
                if (!isOpen) e.currentTarget.style.borderColor = 'rgba(0,0,0,0.03)';
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '20px'
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: 'var(--primary)',
                  margin: 0,
                  lineHeight: '1.4'
                }}>
                  {faq.question}
                </h3>

                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isOpen ? 'var(--primary)' : 'rgba(0,0,0,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}>
                  <ChevronDown
                    size={18}
                    color={isOpen ? '#fff' : 'var(--primary)'}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  />
                </div>
              </div>

              <div style={{
                maxHeight: isOpen ? '500px' : '0',
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: isOpen ? 1 : 0
              }}>
                <p style={{
                  marginTop: '1.25rem',
                  fontSize: '1.1rem',
                  lineHeight: '1.8',
                  color: 'var(--text-light)',
                  fontWeight: '300'
                }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Quote */}
      <div style={{
        textAlign: 'center',
        marginTop: '6rem',
        color: 'var(--primary)',
        fontSize: '1.1rem',
        fontWeight: '500',
        letterSpacing: '0.5px'
      }}>
        <div style={{
          width: '40px',
          height: '2px',
          background: 'var(--accent)',
          margin: '0 auto 24px'
        }} />
        “When the breath settles, answers arise naturally.”
      </div>
    </div>
  );
};

export default FAQScreen;
