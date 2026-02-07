import { Heart, Users, Target, Zap, CheckCircle, Star, ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const RegulateRestoreMethodScreen = () => {
  const navigate = useNavigate();

  const regulateItems = [
    {
      title: "Nervous System",
      items: [
        "Reduces chronic stress and anxiety",
        "Improves sleep quality", 
        "Calms emotional eating and fatigue"
      ],
      icon: <Heart size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "Hormonal Signals",
      items: [
        "Supports insulin balance",
        "Reduces inflammation",
        "Improves menstrual cycle regularity"
      ],
      icon: <Sparkles size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      title: "Digestive & Metabolic Rhythm",
      items: [
        "Improves gut health",
        "Reduces bloating and cravings", 
        "Enhances nutrient absorption"
      ],
      icon: <Target size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      title: "Lifestyle Patterns",
      items: [
        "Sleep–wake cycle",
        "Meal timing",
        "Balanced movement (no over-exercising)"
      ],
      icon: <Zap size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    }
  ];

  const restoreItems = [
    {
      title: "Metabolism & Energy",
      items: [
        "Sustainable fat loss",
        "Improved stamina and vitality",
        "Stable energy throughout the day"
      ],
      icon: <Zap size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
      title: "Hormonal Balance",
      items: [
        "Reduced PCOD symptoms",
        "Improved reproductive health",
        "Postnatal hormonal recovery"
      ],
      icon: <Sparkles size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      title: "Physical Strength & Mobility",
      items: [
        "Yoga-based functional strength",
        "Core and pelvic floor support",
        "Joint and spine health"
      ],
      icon: <Target size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      title: "Emotional & Mental Resilience",
      items: [
        "Improved self-confidence",
        "Better emotional control",
        "Healthier relationships"
      ],
      icon: <Heart size={32} color="rgba(61, 122, 122, 0.867)" />,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }
  ];

  const supportAreas = [
    "PCOD / PCOS healing",
    "Sustainable weight loss", 
    "Hormonal balance",
    "Nervous system regulation",
    "Prenatal and postnatal care",
    "Couples health and emotional wellbeing"
  ];

  const differences = [
    { wrong: "Crash diet", right: "Root-cause healing" },
    { wrong: "Extreme fitness training", right: "Nervous system–first yoga therapy" },
    { wrong: "Symptom-based treatment", right: "Lifestyle-aligned routines" },
    { wrong: "Quick fixes", right: "Ethical, sustainable wellness approach" }
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1f2937" }}>
      {/* HERO SECTION */}
      <section style={{
        minHeight: "80vh",
        padding: "120px 20px 80px",
        background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Background Elements */}
        <div style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float 6s ease-in-out infinite"
        }} />
        
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1
        }}>
          <div style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(10px)", 
            padding: "8px 24px",
            borderRadius: "50px",
            marginBottom: "32px",
            border: "1px solid rgba(255,255,255,0.3)"
          }}>
            <span style={{ color: "#fff", fontSize: "14px", fontWeight: "600" }}>
              ✨ Yogasahasra's Signature Method
            </span>
          </div>

          <h1 style={{
            fontSize: "64px",
            color: "#ffffff",
            lineHeight: "1.1",
            fontWeight: "800", 
            marginBottom: "24px",
            fontFamily: "'Playfair Display', serif",
            textShadow: "0 4px 20px rgba(0,0,0,0.3)"
          }}>
            Regulate & Restore™ Method
          </h1>

          <p style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.9)",
            marginBottom: "24px",
            fontWeight: "300",
            maxWidth: "900px",
            margin: "0 auto 24px"
          }}>
            A Holistic Yoga & Lifestyle Healing Method for PCOD, Weight Loss, 
            Hormonal Balance, Couples & Motherhood
          </p>

          <p style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.8)",
            lineHeight: "1.8",
            marginBottom: "48px",
            maxWidth: "800px",
            margin: "0 auto 48px"
          }}>
            Unlike quick-fix diets or intense workout plans, this method focuses on first stabilizing the body, 
            then restoring natural health, strength, and balance.
          </p>

          <button
            style={{
              background: "#ffffff",
              color: "rgba(61, 122, 122, 0.867)",
              padding: "20px 48px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px"
            }}
            onClick={() => navigate('/courses')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
            }}
          >
            <Sparkles size={20} />
            Explore Programs
          </button>
        </div>

        {/* Float Animation */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
        `}</style>
      </section>

      {/* WHAT IS THE METHOD */}
      <section style={{
        padding: "80px 20px",
        background: "#ffffff"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Playfair Display', serif"
            }}>
              What Is the Regulate & Restore™ Method?
            </h2>
            
            <p style={{
              fontSize: "20px",
              color: "#4b5563",
              maxWidth: "900px",
              margin: "0 auto",
              lineHeight: "1.8"
            }}>
              Regulate & Restore™ is a two-phase yoga therapy and lifestyle-based approach that helps the body 
              shift from survival mode to healing mode.
            </p>
            
            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px", 
              margin: "24px auto 0",
              lineHeight: "1.7"
            }}>
              Most health issues persist because the body is overstimulated, stressed, and hormonally 
              dysregulated. This method works by restoring internal balance instead of forcing external results.
            </p>
          </div>

          {/* Support Areas */}
          <div style={{
            background: "linear-gradient(135deg, #f8f7ff 0%, #fff 100%)",
            borderRadius: "24px",
            padding: "48px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
            marginBottom: "80px"
          }}>
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#1f2937",
              marginBottom: "32px",
              textAlign: "center"
            }}>
              This approach supports:
            </h3>
            
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {supportAreas.map((area, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px",
                  background: "#ffffff",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
                }}>
                  <CheckCircle size={24} color="#10b981" />
                  <span style={{ fontSize: "16px", fontWeight: "600", color: "#374151" }}>
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 1: REGULATE */}
      <section style={{
        padding: "80px 20px",
        background: "linear-gradient(135deg, #f8f7ff 0%, #ffffff 100%)"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{
              display: "inline-block",
              background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
              color: "#fff",
              padding: "12px 32px",
              borderRadius: "50px",
              fontSize: "16px",
              fontWeight: "700",
              marginBottom: "24px"
            }}>
              Phase 1
            </div>
            
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px", 
              fontWeight: "800",
              color: "#1f2937",
              fontFamily: "'Playfair Display', serif"
            }}>
              Regulate the Body
            </h2>
            
            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.7"
            }}>
              The Regulate phase focuses on calming and stabilizing the body systems that directly affect 
              hormones, metabolism, and mental health.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            marginBottom: "60px"
          }}>
            {regulateItems.map((item, idx) => (
              <div key={idx} style={{
                background: "#ffffff",
                borderRadius: "20px",
                padding: "32px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.05)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)";
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  background: "#fff",
                  borderRadius: "50%",
                  color:"rgba(61, 122, 122, 0.867)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
                }}>
                  {item.icon}
                </div>

                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "#1f2937",
                  marginBottom: "16px"
                }}>
                  {item.title}
                </h3>

                <ul style={{ 
                  listStyle: "none", 
                  padding: 0,
                  margin: 0
                }}>
                  {item.items.map((benefit, benefitIdx) => (
                    <li key={benefitIdx} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                      fontSize: "16px",
                      color: "#4b5563"
                    }}>
                      <CheckCircle size={18} color="#10b981" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{
            background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
            borderRadius: "20px",
            padding: "40px",
            textAlign: "center",
            color: "#fff"
          }}>
            <Star size={48} color="#fff" style={{ marginBottom: "16px" }} />
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              marginBottom: "12px"
            }}>
              Result of Regulation:
            </h3>
            <p style={{ fontSize: "18px", opacity: 0.9 }}>
              The body feels safe, stable, and ready to heal.
            </p>
          </div>
        </div>
      </section>

      {/* PHASE 2: RESTORE */}
      <section style={{
        padding: "80px 20px",
        background: "#ffffff"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{
              display: "inline-block",
              background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
              color: "#fff",
              padding: "12px 32px",
              borderRadius: "50px",
              fontSize: "16px", 
              fontWeight: "700",
              marginBottom: "24px"
            }}>
              Phase 2
            </div>
            
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              color: "#1f2937",
              fontFamily: "'Playfair Display', serif"
            }}>
              Restore Health & Strength
            </h2>
            
            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.7"
            }}>
              Once regulation is achieved, the Restore phase focuses on rebuilding and strengthening the body naturally.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            marginBottom: "60px"
          }}>
            {restoreItems.map((item, idx) => (
              <div key={idx} style={{
                background: "#ffffff",
                borderRadius: "20px",
                padding: "32px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.05)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)";
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  background: "#fff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
                }}>
                  {item.icon}
                </div>

                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "#1f2937",
                  marginBottom: "16px"
                }}>
                  {item.title}
                </h3>

                <ul style={{ 
                  listStyle: "none", 
                  padding: 0,
                  margin: 0
                }}>
                  {item.items.map((benefit, benefitIdx) => (
                    <li key={benefitIdx} style={{
                      display: "flex",
                      alignItems: "center",  
                      gap: "12px",
                      marginBottom: "12px",
                      fontSize: "16px",
                      color: "#4b5563"
                    }}>
                      <CheckCircle size={18} color="#10b981" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{
            background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
            borderRadius: "20px",
            padding: "40px",
            textAlign: "center",
            color: "#fff"
          }}>
            <Star size={48} color="#fff" style={{ marginBottom: "16px" }} />
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              marginBottom: "12px"
            }}>
              Result of Restoration:
            </h3>
            <p style={{ fontSize: "18px", opacity: 0.9 }}>
              Long-lasting transformation without rebound weight gain or burnout.
            </p>
          </div>
        </div>
      </section>

      {/* WHY IT'S DIFFERENT */}
      <section style={{
        padding: "80px 20px",
        background: "linear-gradient(135deg, #f8f7ff 0%, #ffffff 100%)"
      }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Playfair Display', serif"
            }}>
              Why Regulate & Restore™ Is Different
            </h2>
          </div>

          <div style={{ display: "grid", gap: "24px", marginBottom: "60px" }}>
            {differences.map((diff, idx) => (
              <div key={idx} style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                gap: "24px",
                alignItems: "center",
                background: "#ffffff",
                padding: "24px",
                borderRadius: "16px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)"
              }}>
                {/* Wrong Way */}
                <div style={{
                  textAlign: "center",
                  padding: "16px",
                  background: "#fef2f2",
                  borderRadius: "12px",
                  border: "1px solid #fecaca"
                }}>
                  <span style={{
                    fontSize: "24px",
                    marginBottom: "8px",
                    display: "block"
                  }}>❌</span>
                  <span style={{
                    fontSize: "16px",
                    color: "#dc2626",
                    fontWeight: "600"
                  }}>
                    {diff.wrong}
                  </span>
                </div>

                {/* Arrow */}
                <ArrowRight size={32} color="rgba(61, 122, 122, 0.867)" />

                {/* Right Way */}
                <div style={{
                  textAlign: "center", 
                  padding: "16px",
                  background: "#f0fdf4",
                  borderRadius: "12px",
                  border: "1px solid #bbf7d0"
                }}>
                  <span style={{
                    fontSize: "24px",
                    marginBottom: "8px",
                    display: "block"
                  }}>✅</span>
                  <span style={{
                    fontSize: "16px",
                    color: "#059669",
                    fontWeight: "600"
                  }}>
                    {diff.right}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{
        padding: "80px 20px",
        background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867) 0%, rgba(61, 122, 122, 0.867) 100%)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "48px",
            color: "#ffffff",
            fontWeight: "800",
            marginBottom: "24px",
            fontFamily: "'Playfair Display', serif"
          }}>
            Ready to Begin Your Journey?
          </h2>
          
          <p style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.9)",
            marginBottom: "40px",
            lineHeight: "1.7"
          }}>
            Experience the transformative power of the Regulate & Restore™ Method 
            through our specially designed programs.
          </p>

          <button
            style={{
              background: "#ffffff",
              color: "rgba(61, 122, 122, 0.867)",
              padding: "20px 48px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px"
            }}
            onClick={() => navigate('/courses')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
            }}
          >
            <Sparkles size={20} />
            Explore Our Programs
          </button>
        </div>
      </section>
    </div>
  );
};

export default RegulateRestoreMethodScreen;