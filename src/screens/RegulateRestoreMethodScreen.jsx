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
      icon: <Heart size={32} color="var(--primary)" />,
    },
    {
      title: "Hormonal Signals",
      items: [
        "Supports insulin balance",
        "Reduces inflammation",
        "Improves menstrual cycle regularity"
      ],
      icon: <Sparkles size={32} color="var(--primary)" />,
    },
    {
      title: "Digestive & Metabolic Rhythm",
      items: [
        "Improves gut health",
        "Reduces bloating and cravings",
        "Enhances nutrient absorption"
      ],
      icon: <Target size={32} color="var(--primary)" />,
    },
    {
      title: "Lifestyle Patterns",
      items: [
        "Sleep–wake cycle",
        "Meal timing",
        "Balanced movement (no over-exercising)"
      ],
      icon: <Zap size={32} color="var(--primary)" />,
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
      icon: <Zap size={32} color="var(--primary)" />,
    },
    {
      title: "Hormonal Balance",
      items: [
        "Reduced PCOD symptoms",
        "Improved reproductive health",
        "Postnatal hormonal recovery"
      ],
      icon: <Sparkles size={32} color="var(--primary)" />,
    },
    {
      title: "Physical Strength & Mobility",
      items: [
        "Yoga-based functional strength",
        "Core and pelvic floor support",
        "Joint and spine health"
      ],
      icon: <Target size={32} color="var(--primary)" />,
    },
    {
      title: "Emotional & Mental Resilience",
      items: [
        "Improved self-confidence",
        "Better emotional control",
        "Healthier relationships"
      ],
      icon: <Heart size={32} color="var(--primary)" />,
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
    <div style={{ color: "#1f2937" }}>
      {/* HERO SECTION */}
      <section style={{
        minHeight: "80vh",
        padding: "120px 20px 80px",
        background: "var(--primary)",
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
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(10px)",
            padding: "8px 24px",
            borderRadius: "50px",
            marginBottom: "32px",
            border: "1px solid rgba(255,255,255,0.2)"
          }}>
            <span style={{ color: "var(--accent)", fontSize: "14px", fontWeight: "700", letterSpacing: "1px" }}>
              ✨ YOGASAHASRA'S SIGNATURE METHOD
            </span>
          </div>

          <h1 style={{
            fontSize: "64px",
            color: "#ffffff",
            lineHeight: "1.1",
            fontWeight: "800",
            marginBottom: "24px",
            textShadow: "0 4px 20px rgba(0,0,0,0.2)"
          }}>
            Regulate & Restore™ Method
          </h1>

          <p style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.95)",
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
            color: "rgba(255,255,255,0.85)",
            lineHeight: "1.8",
            marginBottom: "48px",
            maxWidth: "800px",
            margin: "0 auto 48px",
            fontWeight: "300"
          }}>
            Unlike quick-fix diets or intense workout plans, this method focuses on first stabilizing the body,
            then restoring natural health, strength, and balance.
          </p>

          <button
            style={{
              background: "var(--accent)",
              color: "#fff",
              padding: "20px 48px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px"
            }}
            onClick={() => navigate('/courses')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.background = "var(--accent-dark)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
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
            50% { transform: translateY(-20px) rotate(10deg); }
          }
        `}</style>
      </section>

      {/* WHAT IS THE METHOD */}
      <section style={{
        padding: "100px 20px",
        background: "#ffffff"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              color: "var(--primary)",
              lineHeight: "1.2"
            }}>
              What Is the Regulate & Restore™ Method?
            </h2>

            <p style={{
              fontSize: "20px",
              color: "#4b5563",
              maxWidth: "900px",
              margin: "0 auto",
              lineHeight: "1.8",
              fontWeight: "300"
            }}>
              Regulate & Restore™ is a two-phase yoga therapy and lifestyle-based approach that helps the body
              shift from survival mode to healing mode.
            </p>

            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px",
              margin: "24px auto 0",
              lineHeight: "1.7",
              fontWeight: "300"
            }}>
              Most health issues persist because the body is overstimulated, stressed, and hormonally
              dysregulated. This method works by restoring internal balance instead of forcing external results.
            </p>
          </div>

          {/* Support Areas */}
          <div style={{
            background: "#fafafc",
            borderRadius: "32px",
            padding: "60px 48px",
            border: "1px solid rgba(61, 122, 122, 0.05)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.03)",
            marginBottom: "80px"
          }}>
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "var(--primary)",
              marginBottom: "40px",
              textAlign: "center"
            }}>
              This approach supports:
            </h3>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px"
            }}>
              {supportAreas.map((area, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "20px 24px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
                  border: "1px solid rgba(0,0,0,0.03)"
                }}>
                  <CheckCircle size={24} color="var(--primary)" />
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
        padding: "100px 20px",
        background: "#fdfdfd"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "70px" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(61, 122, 122, 0.1)",
              color: "var(--primary)",
              padding: "10px 32px",
              borderRadius: "50px",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "24px"
            }}>
              PHASE 1
            </div>

            <h2 style={{
              fontSize: "52px",
              marginBottom: "24px",
              fontWeight: "800",
              color: "var(--primary)",
              lineHeight: "1.2"
            }}>
              Regulate the Body
            </h2>

            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.8",
              fontWeight: "300"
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
                borderRadius: "24px",
                padding: "40px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.03)",
                transition: "all 0.4s ease"
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(61, 122, 122, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.04)";
                }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  background: "rgba(61, 122, 122, 0.05)",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "28px"
                }}>
                  {item.icon}
                </div>

                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "var(--primary)",
                  marginBottom: "20px"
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
                      alignItems: "flex-start",
                      gap: "12px",
                      marginBottom: "16px",
                      fontSize: "15px",
                      color: "#4b5563",
                      lineHeight: "1.5",
                      fontWeight: "300"
                    }}>
                      <div style={{ marginTop: "4px" }}>
                        <CheckCircle size={18} color="var(--primary)" />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{
            background: "var(--primary)",
            borderRadius: "32px",
            padding: "50px",
            textAlign: "center",
            color: "#fff",
            boxShadow: "0 20px 50px rgba(61, 122, 122, 0.2)"
          }}>
            <Star size={48} color="var(--accent)" fill="var(--accent)" style={{ marginBottom: "20px" }} />
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              marginBottom: "12px"
            }}>
              Result of Regulation:
            </h3>
            <p style={{ fontSize: "20px", opacity: 0.9, fontWeight: "300" }}>
              The body feels safe, stable, and ready to heal.
            </p>
          </div>
        </div>
      </section>

      {/* PHASE 2: RESTORE */}
      <section style={{
        padding: "100px 20px",
        background: "#ffffff"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "70px" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(234, 179, 8, 0.1)",
              color: "var(--accent-dark)",
              padding: "10px 32px",
              borderRadius: "50px",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "24px"
            }}>
              PHASE 2
            </div>

            <h2 style={{
              fontSize: "52px",
              marginBottom: "24px",
              fontWeight: "800",
              color: "var(--primary)",
              lineHeight: "1.2"
            }}>
              Restore Health & Strength
            </h2>

            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.8",
              fontWeight: "300"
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
                borderRadius: "24px",
                padding: "40px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.03)",
                transition: "all 0.4s ease"
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(234, 179, 8, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.04)";
                }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  background: "rgba(234, 179, 8, 0.05)",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "28px"
                }}>
                  <div style={{ color: "var(--accent)" }}>
                    {item.icon}
                  </div>
                </div>

                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "var(--primary)",
                  marginBottom: "20px"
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
                      alignItems: "flex-start",
                      gap: "12px",
                      marginBottom: "16px",
                      fontSize: "15px",
                      color: "#4b5563",
                      lineHeight: "1.5",
                      fontWeight: "300"
                    }}>
                      <div style={{ marginTop: "4px" }}>
                        <CheckCircle size={18} color="var(--accent)" />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{
            background: "var(--primary)",
            borderRadius: "32px",
            padding: "50px",
            textAlign: "center",
            color: "#fff",
            boxShadow: "0 20px 50px rgba(61, 122, 122, 0.2)"
          }}>
            <Star size={48} color="var(--accent)" fill="var(--accent)" style={{ marginBottom: "20px" }} />
            <h3 style={{
              fontSize: "28px",
              fontWeight: "700",
              marginBottom: "12px"
            }}>
              Result of Restoration:
            </h3>
            <p style={{ fontSize: "20px", opacity: 0.9, fontWeight: "300" }}>
              Long-lasting transformation without rebound weight gain or burnout.
            </p>
          </div>
        </div>
      </section>

      {/* WHY IT'S DIFFERENT */}
      <section style={{
        padding: "100px 20px",
        background: "#fafafc"
      }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "70px" }}>
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              color: "var(--primary)",
              lineHeight: "1.2"
            }}>
              Why Regulate & Restore™ Is Different
            </h2>
          </div>

          <div style={{ display: "grid", gap: "24px", marginBottom: "60px" }}>
            {differences.map((diff, idx) => (
              <div key={idx} style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                gap: "32px",
                alignItems: "center",
                background: "#ffffff",
                padding: "32px",
                borderRadius: "24px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
                border: "1px solid rgba(0,0,0,0.02)"
              }}>
                {/* Wrong Way */}
                <div style={{
                  textAlign: "center",
                  padding: "24px",
                  background: "#fff5f5",
                  borderRadius: "16px",
                  border: "1px solid #fee2e2"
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
                <div style={{ color: "var(--primary)" }}>
                  <ArrowRight size={32} />
                </div>

                {/* Right Way */}
                <div style={{
                  textAlign: "center",
                  padding: "24px",
                  background: "#f0fdf4",
                  borderRadius: "16px",
                  border: "1px solid #dcfce7"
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
        padding: "120px 20px",
        background: "var(--primary)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Background Decorative Element */}
        <div style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "50%",
        }} />

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{
            fontSize: "56px",
            color: "#ffffff",
            fontWeight: "800",
            marginBottom: "24px",
            lineHeight: "1.2"
          }}>
            Ready to Begin Your Journey?
          </h2>

          <p style={{
            fontSize: "22px",
            color: "rgba(255,255,255,0.9)",
            marginBottom: "50px",
            lineHeight: "1.7",
            fontWeight: "300"
          }}>
            Experience the transformative power of the Regulate & Restore™ Method
            through our specially designed programs.
          </p>

          <button
            style={{
              background: "var(--accent)",
              color: "#fff",
              padding: "22px 60px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px"
            }}
            onClick={() => navigate('/courses')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.background = "var(--accent-dark)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
            }}
          >
            <Sparkles size={22} />
            Explore Our Programs
          </button>
        </div>
      </section>
    </div>
  );
};

export default RegulateRestoreMethodScreen;