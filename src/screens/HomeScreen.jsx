import { Play, Users, Heart, Zap, Target, Sparkles, Star, Award, TrendingUp } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import coursesData from "../data/coursesData";

const HomeScreen = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: <Heart size={42} color="#8B5CF6" />,
      title: "Nervous System Regulation",
      description: "Calm the nervous system and create internal safety for sustainable healing and transformation.",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      icon: <Users size={42} color="#EC4899" />,
      title: "Hormonal Balance",
      description: "Support hormonal communication and metabolic health through mindful, consistent practice.",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      icon: <Target size={42} color="#10B981" />,
      title: "Reproductive Wellbeing",
      description: "Build strength, stability, and awareness for preconception, prenatal, and postnatal care.",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      icon: <Zap size={42} color="#F59E0B" />,
      title: "Stress Reduction",
      description: "Release chronic stress and fatigue while cultivating emotional grounding and resilience.",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1f2937", overflow: "hidden" }}>
      {/* HERO */}
      <section
        style={{
          minHeight: "70vh",
          padding: "80px 20px 60px",
          backgroundImage: "url('yoga-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Dark overlay for better text contrast */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.3)",
          zIndex: 0
        }} />
        {/* Animated Background Elements */}
        <div style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float 6s ease-in-out infinite",
          filter: "blur(60px)"
        }} />
        <div style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float 8s ease-in-out infinite",
          animationDelay: "2s",
          filter: "blur(60px)"
        }} />
        
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
            position: "relative",
            zIndex: 1
          }}
        >
          {/* LEFT */}
          <div style={{ animation: "fadeInUp 1s ease-out" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(10px)",
              padding: "8px 20px",
              borderRadius: "50px",
              marginBottom: "24px",
              border: "1px solid rgba(255,255,255,0.3)"
            }}>
              <span style={{ color: "#fff", fontSize: "14px", fontWeight: "600" }}>
                ✨ Transform Your Wellness Journey
              </span>
            </div>
            
            <h1
              style={{
                fontSize: "64px",
                color: "#ffffff",
                lineHeight: "1.1",
                fontWeight: "800",
                marginBottom: "24px",
                fontFamily: "'Playfair Display', serif",
                textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)"
              }}
            >
              Find Your Inner Peace
            </h1>
            <h2 style={{
              fontSize: "36px",
              color: "rgba(255,255,255,0.95)",
              marginBottom: "24px",
              fontWeight: "500",
              fontFamily: "'Inter', sans-serif",
              textShadow: "0 2px 10px rgba(0,0,0,0.8), 0 1px 5px rgba(0,0,0,0.6)"
            }}>
              Regulate. Restore. Reconnect.
            </h2>

            <p style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.95)",
              lineHeight: "1.8",
              marginBottom: "40px",
              maxWidth: "540px",
              textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.5)"
            }}>
              Yogasahasra is a women-centric online yoga and wellness platform guided by the Regulate & Restore Method.
            </p>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <button
                style={{
                  color: "#ffffff",
                  padding: "18px 40px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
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

              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  // background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.25)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Play size={20} fill="white" />
                View Schedule
              </button>
            </div>

            <div style={{
              marginTop: "50px",
              display: "flex",
              gap: "40px",
              alignItems: "center"
            }}>
              <div>
                <div style={{ fontSize: "36px", fontWeight: "800", color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>500+</div>
                <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.9)", textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>Happy Students</div>
              </div>
              <div>
                <div style={{ fontSize: "36px", fontWeight: "800", color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>50+</div>
                <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.9)", textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>Expert Teachers</div>
              </div>
              <div>
                <div style={{ fontSize: "36px", fontWeight: "800", color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>100+</div>
                <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.9)", textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>Classes</div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          {/* <div style={{ animation: "fadeInUp 1s ease-out 0.3s backwards" }}>
            <div style={{ position: "relative" }}>
              <div style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg, #EC4899, #8B5CF6)",
                borderRadius: "32px",
                opacity: 0.3,
                filter: "blur(30px)"
              }} />
              <img
                src="yoga.png"
                alt="Yoga"
                style={{
                  width: "100%",
                  height: "580px",
                  objectFit: "cover",
                  borderRadius: "32px",
                  boxShadow: "0 40px 100px rgba(0,0,0,0.3)",
                  border: "4px solid rgba(255,255,255,0.2)",
                  position: "relative",
                  zIndex: 1
                }}
              />
            </div>
          </div> */}
        </div>
      </section>

      {/* YOGA THAT BEGINS WITH REGULATION */}
      <section style={{ 
        padding: "100px 20px", 
        background: "linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)",
        position: "relative"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <div style={{
            display: "inline-block",
            background: "fff",
            border:"2px solid rgba(61, 122, 122, 0.867)",
            padding: "6px 18px",
            borderRadius: "50px",
            marginBottom: "20px"
          }}>
            <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
              OUR PHILOSOPHY
            </span>
          </div>
          
          <h2 style={{
            fontSize: "48px",
            marginBottom: "24px",
            fontWeight: "800",
            background: "rgba(61, 122, 122, 0.867)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "'Playfair Display', serif"
          }}>
            Yoga That Begins with Regulation
          </h2>
          
          <p style={{
            fontSize: "19px",
            color: "#4b5563",
            maxWidth: "880px",
            margin: "0 auto 30px",
            lineHeight: "1.8"
          }}>
            Modern women often follow routines that push the body without addressing internal imbalance.
            Chronic stress, hormonal fluctuations, irregular lifestyle rhythms, and nervous system overload are
            common root causes behind weight challenges, PCOD symptoms, fertility concerns, and postnatal fatigue.
          </p>
          
          <p style={{
            fontSize: "19px",
            color: "#4b5563",
            maxWidth: "880px",
            margin: "0 auto 50px",
            lineHeight: "1.8"
          }}>
            At Yogasahasra, we believe that <strong style={{ color: "rgba(61, 122, 122, 0.867)" }}>regulation comes before results</strong>. 
            When the nervous system settles and the body feels supported, healing begins naturally.
          </p>
          
          <button style={{
            
            color: "#fff",
            padding: "18px 40px",
            borderRadius: "50px",
            fontSize: "16px",
            fontWeight: "700",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 20px 40px rgba(102,126,234,0.4)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow = "0 25px 50px rgba(102,126,234,0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 20px 40px rgba(102,126,234,0.4)";
          }}
          >
            Discover the Regulate & Restore Approach
          </button>
        </div>
      </section>

      {/* THE REGULATE & RESTORE METHOD */}
      <section
  style={{
    padding: "80px 20px",
    background: "linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%)",
  }}
>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ textAlign: "center", marginBottom: "60px" }}>
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
          fontWeight: "800",
          background:"rgba(61, 122, 122, 0.867)",
          //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        The Regulate & Restore Method
      </h2>
      <p
        style={{
          fontSize: "18px",
          color: "#4b5563",
          maxWidth: "900px",
          margin: "0 auto",
          lineHeight: "1.7",
        }}
      >
        Yogasahasra's signature framework for women's health and long-term
        wellbeing — built on consistency, awareness, and internal safety.
      </p>
    </div>

    {/* CARDS */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(220px, 1fr))",
        gap: "24px",
      }}
      className="method-grid"
    >
      {[
        {
          title: "Regulate the Nervous System",
          description:
            "Calm chronic stress and create internal safety for healing.",
          gradient: "linear-gradient(135deg, #667eea, #764ba2)",
          icon: "🧘‍♀️",
        },
        {
          title: "Hormonal Communication",
          description:
            "Support hormonal balance and metabolic efficiency.",
          gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
          icon: "✨",
        },
        {
          title: "Strength & Mobility",
          description:
            "Build sustainable strength with safety and awareness.",
          gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
          icon: "💪",
        },
        {
          title: "Daily Rhythm",
          description:
            "Create consistent practices for long-term wellbeing.",
          gradient: "linear-gradient(135deg, #fa709a, #fee140)",
          icon: "☀️",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          style={{
            padding: "28px 22px",
            background: "#ffffff",
            borderRadius: "20px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            textAlign: "center",
            border: "1px solid rgba(0,0,0,0.05)",
            transition: "all 0.35s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow =
              "0 16px 40px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 8px 24px rgba(0,0,0,0.08)";
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              background: "rgba(61, 122, 122, 0.867)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 18px",
              fontSize: "28px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            {item.icon}
          </div>

          <h3
            style={{
              fontSize: "18px",
              marginBottom: "10px",
              fontWeight: "700",
              color: "#1F2937",
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              color: "#6b7280",
              lineHeight: "1.6",
              fontSize: "14px",
            }}
          >
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Learn More Button */}
  <div style={{ textAlign: "center", marginTop: "48px" }}>
    <button
      style={{
      
        color: "#ffffff",
        padding: "16px 40px",
        borderRadius: "50px",
        fontSize: "16px",
        fontWeight: "600",
        border: "none",
        cursor: "pointer",
        boxShadow: "0 8px 24px rgba(102,126,234,0.3)",
        transition: "all 0.3s ease",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px"
      }}
      onClick={() => navigate('/method')}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(102,126,234,0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(102,126,234,0.3)";
      }}
    >
      Learn More About Our Method
      <span style={{ fontSize: "12px" }}>→</span>
    </button>
  </div>

  {/* RESPONSIVE */}
  <style>{`
    @media (max-width: 1024px) {
      .method-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 640px) {
      .method-grid {
        grid-template-columns: 1fr;
      }
    }
  `}</style>
</section>

      

      {/* WHO IS YOGASAHASRA FOR */}
      <section style={{ 
        padding: "100px 20px", 
        background: "linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}>
          <div>
            <div style={{
              display: "inline-block",
              background: "fff",
              padding: "6px 18px",
              border:"2px solid rgba(61, 122, 122, 0.867)",
              borderRadius: "50px",
              marginBottom: "20px"
            }}>
              <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
                FOR YOU
              </span>
            </div>
            
            <h2 style={{
              fontSize: "48px",
              marginBottom: "28px",
              fontWeight: "800",
              background:"rgba(61, 122, 122, 0.867)",
              //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Playfair Display', serif",
              lineHeight: "1.2"
            }}>
              Who Is Yogasahasra For?
            </h2>
            
            <p style={{
              fontSize: "18px",
              color: "#4b5563",
              marginBottom: "24px",
              lineHeight: "1.8"
            }}>
              Yogasahasra is created for women who are seeking a <strong style={{ color: "rgba(61, 122, 122, 0.867)" }}>calm, safe, and structured</strong> yoga practice that
              respects the body's changing needs.
            </p>
            
            <div style={{ marginBottom: "24px" }}>
              {[
                "Women seeking weight loss through yoga",
                "Managing PCOD or PCOS naturally",
                "Preparing for a healthy pregnancy",
                "Prenatal & postnatal care",
                "Recovering from stress & anxiety"
              ].map((item, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "14px"
                }}>
                  <div style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "rgba(61, 122, 122, 0.867)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}>
                    <span style={{ color: "#fff", fontSize: "12px", fontWeight: "bold" }}>✓</span>
                  </div>
                  <span style={{ fontSize: "16px", color: "#374151" }}>{item}</span>
                </div>
              ))}
            </div>
            
            <button style={{
            
              color: "#fff",
              padding: "18px 40px",
              borderRadius: "50px",
              fontSize: "16px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 20px 40px rgba(102,126,234,0.4)",
              transition: "all 0.3s ease",
              marginTop: "16px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(102,126,234,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(102,126,234,0.4)";
            }}
            >
              See How Yogasahasra Can Support You
            </button>
          </div>
          
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
              borderRadius: "32px",
              opacity: 0.2,
              filter: "blur(40px)"
            }} />
            <img
              src="yoga.png"
              alt="Women practicing yoga"
              style={{
                width: "100%",
                height: "500px",
                objectFit: "cover",
                borderRadius: "32px",
                boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
                border: "4px solid rgba(255,255,255,0.8)",
                position: "relative",
                zIndex: 1
              }}
            />
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section style={{ 
        padding: "100px 20px", 
        background: "linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%)" 
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "70px" }}>
            <div style={{
              display: "inline-block",
              //background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
              border:"2px solid rgba(61, 122, 122, 0.867)",
              padding: "6px 18px",
              borderRadius: "50px",
              marginBottom: "20px"
            }}>
              <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
                OUR PROGRAMS
              </span>
            </div>
            
            <h2 style={{
              fontSize: "48px",
              marginBottom: "24px",
              fontWeight: "800",
              background:"rgba(61, 122, 122, 0.867)",
              //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Playfair Display', serif"
            }}>
              Programs Guided by Regulate & Restore
            </h2>
            
            <p style={{
              fontSize: "19px",
              color: "#4b5563",
              maxWidth: "880px",
              margin: "0 auto",
              lineHeight: "1.8"
            }}>
              All Yogasahasra programs are rooted in the same core method and adapted thoughtfully to support
              different phases of a woman's life.
            </p>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "35px",
          }}>
            {coursesData.slice(0, 3).map((course, idx) => (
              <div
                key={course.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  transition: "all 0.4s ease",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
                }}
              >
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                      transition: "transform 0.4s ease"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                  />
                  <div style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    background:"rgba(61, 122, 122, 0.867)",
                    //background: ["linear-gradient(135deg, #667eea, #764ba2)", "linear-gradient(135deg, #f093fb, #f5576c)", "linear-gradient(135deg, #4facfe, #00f2fe)", "linear-gradient(135deg, #fa709a, #fee140)"][idx % 4],
                    padding: "8px 16px",
                    borderRadius: "50px",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: "#fff"
                  }}>
                    Program {course.id}
                  </div>
                </div>
                
                <div style={{ padding: "30px" }}>
                  <h3 style={{
                    fontSize: "20px",
                    marginBottom: "14px",
                    fontWeight: "700",
                    color: "#1F2937",
                    lineHeight: "1.4"
                  }}>
                    {course.title}
                  </h3>
                  
                  {/* <p style={{
                    color: "#6b7280",
                    marginBottom: "24px",
                    lineHeight: "1.7",
                    fontSize: "15px"
                  }}>
                    {course.description}
                  </p> */}
                  
                  <button style={{
                 
                    color: "#fff",
                    padding: "14px 28px",
                    borderRadius: "50px",
                    fontSize: "14px",
                    fontWeight: "700",
                    border: "none",
                    cursor: "pointer",
                    width: "100%",
                    transition: "all 0.3s ease",
                    boxShadow: "0 10px 20px rgba(102,126,234,0.3)"
                  }}
                  onClick={() => navigate(`/courses/${course.id}`)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 15px 30px rgba(102,126,234,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 20px rgba(102,126,234,0.3)";
                  }}
                  >
                    Explore This Program
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
     <section
  style={{
    padding: "80px 20px",
    background: "linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)",
  }}
>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ textAlign: "center", marginBottom: "50px" }}>
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
          fontWeight: "800",
          background:"rgba(61, 122, 122, 0.867)",
          //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        Benefits of Regulate & Restore
      </h2>
    </div>

    {/* BENEFIT CARDS */}
    <div
      className="benefit-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(220px, 1fr))",
        gap: "24px",
      }}
    >
      {features.map((feature, idx) => (
        <div
          key={idx}
          style={{
            padding: "26px 22px",
            background: "#ffffff",
            borderRadius: "20px",
            textAlign: "center",
            border: "1px solid rgba(0,0,0,0.05)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            transition: "all 0.35s ease",
            cursor: "pointer",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow =
              "0 16px 40px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 8px 24px rgba(0,0,0,0.08)";
          }}
        >
          {/* TOP ACCENT */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "3px",
              background: "rgba(61, 122, 122, 0.867)",
            }}
          />

          {/* ICON */}
          <div
            style={{
              width: "56px",
              height: "56px",
              background: "rgba(61, 122, 122, 0.867)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
            }}
          >
            <div style={{ filter: "brightness(0) invert(1)" }}>
              {feature.icon}
            </div>
          </div>

          <h3
            style={{
              fontSize: "17px",
              marginBottom: "8px",
              fontWeight: "700",
              color: "#1F2937",
            }}
          >
            {feature.title}
          </h3>

          <p
            style={{
              color: "#6b7280",
              lineHeight: "1.6",
              fontSize: "14px",
            }}
          >
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* RESPONSIVE GRID */}
  <style>{`
    @media (max-width: 1024px) {
      .benefit-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 640px) {
      .benefit-grid {
        grid-template-columns: 1fr;
      }
    }
  `}</style>
</section>

     
     
    {/* CTA */}
<section
  style={{
    padding: "120px 20px",
    background: "rgba(61, 122, 122, 0.867)",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* Animated Background Elements */}
  <div
    style={{
      position: "absolute",
      top: "20%",
      right: "10%",
      width: "300px",
      height: "300px",
      background:
        "rgba(61, 122, 122, 0.867)",
      borderRadius: "50%",
      filter: "blur(60px)",
    }}
  />
  <div
    style={{
      position: "absolute",
      bottom: "20%",
      left: "10%",
      width: "250px",
      height: "250px",
      background:"rgba(61, 122, 122, 0.867)",
      //background:
       // "radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 70%)",
      borderRadius: "50%",
      filter: "blur(60px)",
    }}
  />

  <div
    style={{
      position: "relative",
      zIndex: 1,
      maxWidth: "900px",
      margin: "0 auto",
    }}
  >
    <div
      style={{
        display: "inline-block",
        background: "rgba(255,255,255,0.2)",
        backdropFilter: "blur(10px)",
        padding: "8px 20px",
        borderRadius: "50px",
        marginBottom: "24px",
        border: "1px solid rgba(255,255,255,0.3)",
      }}
    >
      <span
        style={{
          color: "#fff",
          fontSize: "14px",
          fontWeight: "700",
          letterSpacing: "1px",
        }}
      >
        START YOUR JOURNEY
      </span>
    </div>

    <h2
      style={{
        color: "#ffffff",
        fontSize: "56px",
        fontWeight: "800",
        maxWidth: "800px",
        margin: "0 auto 28px",
        lineHeight: "1.2",
        fontFamily: "'Playfair Display', serif",
        textShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      Begin Your Journey with Yogasahasra
    </h2>

    <p
      style={{
        color: "rgba(255,255,255,0.95)",
        fontSize: "19px",
        maxWidth: "700px",
        margin: "0 auto 50px",
        lineHeight: "1.8",
      }}
    >
      Yogasahasra offers a grounded yoga approach for women who want sustainable
      wellbeing without overwhelm or pressure. The Regulate & Restore Method
      provides a supportive path forward.
    </p>

    <div
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <button
        style={{
          background: "#ffffff",
          color: "rgba(61, 122, 122, 0.867)",
          padding: "20px 50px",
          borderRadius: "50px",
          fontSize: "17px",
          fontWeight: "700",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow =
            "0 25px 50px rgba(0,0,0,0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 20px 40px rgba(0,0,0,0.3)";
        }}
      >
        Explore the Regulate & Restore Method
      </button>

      <button
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(10px)",
          color: "#ffffff",
          padding: "20px 50px",
          borderRadius: "50px",
          fontSize: "17px",
          fontWeight: "700",
          border: "2px solid rgba(255,255,255,0.4)",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background =
            "rgba(255,255,255,0.25)";
          e.currentTarget.style.transform = "translateY(-3px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background =
            "rgba(255,255,255,0.15)";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Contact Yogasahasra
      </button>
    </div>
  </div>
</section>
    </div>
  );
};

export default HomeScreen;