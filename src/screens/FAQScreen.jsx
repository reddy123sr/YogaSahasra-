import React, { useState } from 'react';
import { ChevronDown, Flower } from 'lucide-react';

const FAQScreen = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Are Yogasahasra programs suitable for beginners?",
      answer: "Yes. All sessions are gently guided with clear instructions and suitable modifications."
    },
    {
      question: "Are the sessions conducted live?",
      answer: "Yes. Sessions are conducted live to ensure mindful guidance and safety."
    },
    {
      question: "Can I join from anywhere?",
      answer: "Yes. Yogasahasra programs are accessible online from anywhere."
    },
    {
      question: "Is Yogasahasra only for women with health concerns?",
      answer: "No. The Regulate & Restore Method supports balance and wellbeing for all women."
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#FAF9F7',
      padding: '4rem 1.5rem',
      fontFamily: "'Playfair Display', serif"
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <Flower size={48} color="#8B9D83" style={{ marginBottom: '1rem' }} />
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '400',
          color: '#3F4A44',
          marginBottom: '0.5rem'
        }}>
          Frequently Asked Questions
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#6B7280',
          fontStyle: 'italic'
        }}>
          A gentle space for clarity and understanding
        </p>
      </div>

      {/* FAQ Items */}
      <div style={{
        maxWidth: '760px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem'
      }}>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                padding: '1.5rem 1.75rem',
                cursor: 'pointer',
                border: '1px solid rgba(0,0,0,0.06)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: '400',
                  color: '#3F4A44',
                  margin: 0
                }}>
                  {faq.question}
                </h3>

                <ChevronDown
                  size={22}
                  color="#8B9D83"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.3s ease'
                  }}
                />
              </div>

              {isOpen && (
                <p style={{
                  marginTop: '1rem',
                  fontSize: '1rem',
                  lineHeight: '1.7',
                  color: '#4B5563',
                  fontFamily: "'Segoe UI', sans-serif"
                }}>
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Quote */}
      <div style={{
        textAlign: 'center',
        marginTop: '5rem',
        color: '#8B9D83',
        fontStyle: 'italic'
      }}>
        “When the breath settles, answers arise naturally.”
      </div>
    </div>
  );
};

export default FAQScreen;
