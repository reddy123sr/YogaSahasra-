import { Play, Users, Heart, Zap, Target, Sparkles, Star, Award, TrendingUp, ArrowRight, ChevronDown } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import coursesData from "../data/coursesData";

const HomeScreen = () => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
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
    <div style={{ color: "#1f2937", overflow: "hidden" }}>
      {/* HERO */}
      <section
        style={{
          minHeight: "85vh",
          padding: "100px 20px 80px",
          backgroundImage: "url('hero-yoga.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center"
        }}
      >
        {/* Dark overlay for better text contrast */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, rgba(61, 122, 122, 0.7) 0%, rgba(0, 0, 0, 0.6) 100%)",
          zIndex: 0
        }} />
        
        {/* Animated Background Elements */}
        <div style={{
          position: "absolute",
          top: "15%",
          right: "8%",
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, rgba(161, 98, 7, 0.25) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float 6s ease-in-out infinite",
          filter: "blur(80px)"
        }} />
        <div style={{
          position: "absolute",
          bottom: "15%",
          left: "8%",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float 8s ease-in-out infinite",
          animationDelay: "2s",
          filter: "blur(70px)"
        }} />

        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            width: "100%",
            position: "relative",
            zIndex: 1
          }}
        >
          {/* CENTER ALIGNED CONTENT */}
          <div style={{ 
            maxWidth: "900px", 
            margin: "0 auto",
            textAlign: "center",
            animation: "fadeInUp 1s ease-out" 
          }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
             
              background: "linear-gradient(135deg, rgba(161, 98, 7, 0.95) 0%, rgba(133, 77, 14, 0.95) 100%)",
              backdropFilter: "blur(10px)",
              padding: "10px 28px",
              borderRadius: "50px",
              marginBottom: "28px",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 8px 32px rgba(161, 98, 7, 0.3)"
            }}>
              <Sparkles size={18} color="#fff" />
              <span style={{ 
                //fontFamily:"Plus Jakarta Sans,Plus Jakarta Sans Placeholder,sans-serif",
                color: "#fff", 
                fontSize: "15px", 
                fontWeight: "700", 
                letterSpacing: "1px",
                textTransform: "uppercase"
              }}>
                Transform Your Wellness Journey
              </span>
              <Sparkles size={18} color="#CA8A04" />
            </div>

            {/* Main Heading */}
            <h1 style={{
              //fontFamily:"Hedvig Letters Serif, Hedvig Letters Serif Placeholder, serif",
              fontSize: "50px",
              color: "#ffffff",
              marginBottom: "28px",
              fontWeight: "200",
              lineHeight: "1.15",
              textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              letterSpacing: "-0.5px"
            }}>
              Holistic Yoga & Lifestyle Healing for{" "}
              <span style={{
                background: "linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                PCOD, Weight Loss
              </span>
              {" "}&{" "}
              <span style={{
                background: "linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                Hormonal Balance
              </span>
            </h1>

            {/* Subtitle */}
            <p style={{
              //fontFamily:"Plus Jakarta Sans,Plus Jakarta Sans Placeholder,sans-serif",
              fontSize: "18px",
              color: "rgba(255,255,255,0.75)",
              lineHeight: "1.7",
              marginBottom: "45px",
              maxWidth: "700px",
              margin: "0 auto 45px",
              fontWeight: "400",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)"
            }}>
              A nervous system–first approach using the <strong>Regulate & Restore™ Method</strong> — designed for women, couples, and mothers at every life stage.
            </p>

            {/* CTA Buttons */}
            <div style={{ 
              display: "flex", 
              gap: "20px", 
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "60px"
            }}>
              <button
                style={{
                  background: "var(--accent)",
                  color: "#ffffff",
                  padding: "20px 45px",
                  borderRadius: "50px",
                  fontSize: "17px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 20px 40px rgba(161, 98, 7, 0.3)",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}
                onClick={() => navigate('/courses')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 25px 50px rgba(161, 98, 7, 0.4)";
                  e.currentTarget.style.background = "var(--accent-dark)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(161, 98, 7, 0.3)";
                  e.currentTarget.style.background = "var(--accent)";
                }}
              >
                <Sparkles size={22} />
                Explore Programs
              </button>

              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  border: "2px solid rgba(255,255,255,0.4)",
                  padding: "18px 35px",
                  borderRadius: "50px",
                  fontSize: "17px",
                  fontWeight: "700",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
                onClick={() => navigate('/method')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.3)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
                }}
              >
                <Play size={20} fill="white" />
                Learn Our Method
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: "flex",
              gap: "50px",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap"
            }}>
              <div style={{
                padding: "20px 30px",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                minWidth: "140px"
              }}>
                <div style={{ 
                  fontSize: "42px", 
                  fontWeight: "800", 
                  color: "#FCD34D", 
                  textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  marginBottom: "5px"
                }}>500+</div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "rgba(255,255,255,0.95)", 
                  fontWeight: "600",
                  letterSpacing: "0.5px"
                }}>Women Helped</div>
              </div>
              <div style={{
                padding: "20px 30px",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                minWidth: "140px"
              }}>
                <div style={{ 
                  fontSize: "42px", 
                  fontWeight: "800", 
                  color: "#FCD34D", 
                  textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  marginBottom: "5px"
                }}>95%</div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "rgba(255,255,255,0.95)", 
                  fontWeight: "600",
                  letterSpacing: "0.5px"
                }}>Success Rate</div>
              </div>
              <div style={{
                padding: "20px 30px",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                minWidth: "140px"
              }}>
                <div style={{ 
                  fontSize: "42px", 
                  fontWeight: "800", 
                  color: "#FCD34D", 
                  textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  marginBottom: "5px"
                }}>8+</div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "rgba(255,255,255,0.95)", 
                  fontWeight: "600",
                  letterSpacing: "0.5px"
                }}>Years Experience</div>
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

   {/* THE REGULATE & RESTORE METHOD */}
      <section
        style={{
          padding: "80px 20px",
          background: "linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h3>The Real Problem</h3>
            <h2
              style={{
                fontSize: "42px",
                marginBottom: "20px",
                fontWeight: "800",
                color: "var(--primary)",
              }}
            >
              Why Diets, Workouts & Random Yoga Often Don't Work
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
              When your nervous system is dysregulated, your body stays in survival mode. No amount of calorie counting, intense workouts, or generic yoga can override the stress response that's keeping you stuck in inflammation, hormonal chaos, and weight resistance.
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
                title: "Chronic Stress Response",
                description:
                  "Your body perceives diets as another stressor, triggering cortisol spikes that worsen hormonal imbalance.",

                icon: "🧠",
              },
              {
                title: "Ignores Root Cause",
                description:
                  "Generic approaches treat symptoms, not the nervous system dysregulation driving your PCOD and weight issues.",
                gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
                icon: "✨",
              },
              {
                title: "Unsustainable Pace",
                description:
                  "Intense workouts exhaust already depleted systems, leading to burnout and eventual weight regain.",
                gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
                icon: "🔋",
              },
              {
                title: "Missing Mind-Body Link",
                description:
                  "Without addressing stored trauma and emotional patterns, physical changes remain temporary.",
                gradient: "linear-gradient(135deg, #fa709a, #fee140)",
                icon: "🔄",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: "28px 22px",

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
                    background: "var(--primary)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 18px",
                    fontSize: "28px",
                    boxShadow: "0 8px 20px rgba(61, 122, 122, 0.2)",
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
              background: "var(--accent)",
              color: "#ffffff",
              padding: "16px 40px",
              borderRadius: "50px",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(161, 98, 7, 0.2)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px"
            }}
            onClick={() => navigate('/method')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(133, 77, 14, 0.3)";
              e.currentTarget.style.background = "var(--accent-dark)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(161, 98, 7, 0.2)";
              e.currentTarget.style.background = "var(--accent)";
            }}
          >
            Learn More 
            <ArrowRight size={16} />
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
            border: "2px solid rgba(61, 122, 122, 0.867)",
            padding: "6px 18px",
            borderRadius: "50px",
            marginBottom: "20px"
          }}>
            <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
              Our Signature Approach
            </span>
          </div>

          <h2 style={{
            fontSize: "48px",
            marginBottom: "24px",
            fontWeight: "800",
            background: "rgba(61, 122, 122, 0.867)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            //fontFamily: "'Playfair Display', serif"
          }}>
            The Regulate & Restore™ Method
          </h2>

          <p style={{
            fontSize: "19px",
            color: "#4b5563",
            maxWidth: "880px",
            margin: "0 auto 30px",
            lineHeight: "1.8"
          }}>
            A two-phase approach that honors your body's innate wisdom and healing capacity.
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

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "30px",
            marginBottom: "60px",
            textAlign: "left"
          }}>
            {/* Phase 1: Regulate Card */}
            <div style={{
              background: "#ffffff",
              padding: "40px",
              borderRadius: "32px",
              border: "1px solid rgba(61, 122, 122, 0.1)",
              transition: "all 0.3s ease",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(61, 122, 122, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
              }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: "var(--primary)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "24px",
                color: "#fff"
              }}>
                <Heart size={30} />
              </div>
              <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "16px", color: "var(--primary)" }}>Phase 1: Regulate</h3>
              <p style={{ fontSize: "16px", color: "#4b5563", marginBottom: "24px", fontWeight: "300" }}>
                We begin by calming the nervous system. Healing cannot happen in a state of high alarm.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "Somatic breathwork protocols",
                  "Gentle restorative yoga sequences",
                  "Stress pattern identification & release"
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: "#4b5563" }}>
                    <div style={{ width: "6px", height: "6px", background: "var(--primary)", borderRadius: "50%" }} />
                    <span style={{ fontWeight: "300" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase 2: Restore Card */}
            <div style={{
              background: "#ffffff",
              padding: "40px",
              borderRadius: "32px",
              border: "1px solid rgba(234, 179, 8, 0.1)",
              transition: "all 0.3s ease",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(234, 179, 8, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
              }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: "var(--accent)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "24px",
                color: "#fff"
              }}>
                <Zap size={30} />
              </div>
              <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "16px", color: "var(--accent)" }}>Phase 2: Restore</h3>
              <p style={{ fontSize: "16px", color: "#4b5563", marginBottom: "24px", fontWeight: "300" }}>
                Then, we rebuild. Your regulated system now responds to healing interventions.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "Hormone-balancing nutrition guidance",
                  "Progressive yoga therapy protocols",
                  "Lifestyle rhythm optimization"
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: "#4b5563" }}>
                    <div style={{ width: "6px", height: "6px", background: "var(--accent)", borderRadius: "50%" }} />
                    <span style={{ fontWeight: "300" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button style={{
            background: "var(--accent)",
            color: "#fff",
            padding: "18px 40px",
            borderRadius: "50px",
            fontSize: "16px",
            fontWeight: "700",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 10px 25px rgba(161, 98, 7, 0.3)",
            transition: "all 0.3s ease"
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(133, 77, 14, 0.4)";
              e.currentTarget.style.background = "var(--accent-dark)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(161, 98, 7, 0.3)";
              e.currentTarget.style.background = "var(--accent)";
            }}
          >
            Discover
          </button>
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
              border: "2px solid rgba(61, 122, 122, 0.867)",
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
              background: "rgba(61, 122, 122, 0.867)",
              //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              //fontFamily: "'Playfair Display', serif"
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

          <div className="programs-list" style={{
            display: "flex",
            flexDirection: "column",
            gap: "60px",
          }}>
            {coursesData.map((course, idx) => (
              <div
                key={course.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "40px",
                  overflow: "hidden",
                  boxShadow: "0 15px 45px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  transition: "all 0.4s ease",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: idx % 2 === 1 ? "row-reverse" : "row",
                  minHeight: "350px",
                  height: "400px",
                }}
                className="program-row"
                onClick={() => navigate(`/courses/${course.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 30px 70px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 15px 45px rgba(0,0,0,0.06)";
                }}
              >
                {/* Image Side */}
                <div style={{ width: "50%", position: "relative", overflow: "hidden", flexShrink: 0 }} className="program-image-container">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s ease"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: idx % 2 === 0
                      ? "linear-gradient(to right, rgba(255,255,255,0.05), transparent)"
                      : "linear-gradient(to left, rgba(255,255,255,0.05), transparent)"
                  }} />
                </div>

                {/* Content Side */}
                <div style={{
                  width: "50%",
                  padding: "40px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  background: idx % 2 === 1 ? "#fafcfe" : "#fff"
                }} className="program-content">
                  <div style={{
                    display: "inline-block",
                    background: "rgba(234, 179, 8, 0.12)",
                    color: "#CA8A04",
                    padding: "6px 16px",
                    borderRadius: "50px",
                    fontSize: "12px",
                    fontWeight: "800",
                    marginBottom: "16px",
                    alignSelf: "start",
                    letterSpacing: "1px"
                  }}>
                    PROGRAM {course.id}
                  </div>
                  <h3 style={{
                    fontSize: "28px",
                    marginBottom: "12px",
                    fontWeight: "800",
                    color: "var(--primary)",
                    lineHeight: "1.2",
                    //fontFamily: "'Playfair Display', serif"
                  }}>
                    {course.title}
                  </h3>

                  <p style={{
                    color: "#4b5563",
                    marginBottom: "24px",
                    lineHeight: "1.6",
                    fontSize: "15px",
                    fontWeight: "300",
                    display: "-webkit-box",
                    WebkitLineClamp: "3",
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden"
                  }}>
                    {course.description || "A transformative journey designed to restore vitality, support hormonal health, and cultivate sustainable wellbeing."}
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--accent)", fontWeight: "700" }}>
                    <span>Learn More</span>
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RESPONSIVE PROGRAMS */}
          <style>{`
            @media (max-width: 991px) {
              .program-row {
                flex-direction: column !important;
                min-height: auto !important;
              }
              .program-image-container, .program-content {
                width: 100% !important;
              }
              .program-image-container {
                height: 300px;
              }
              .program-content {
                padding: 40px 30px !important;
              }
            }
          `}</style>
        </div>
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
              border: "2px solid rgba(61, 122, 122, 0.867)",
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
              color: "var(--primary)",
              lineHeight: "1.2"
            }}>
              Is Yogasahasra Right for You?
            </h2>

            <p style={{
              fontSize: "18px",
              color: "#4b5563",
              marginBottom: "24px",
              lineHeight: "1.8",
              fontWeight: "300"
            }}>
              Our approach resonates deeply with women who are ready to heal differently. You might be perfect for our programs if...
            </p>

            <div style={{ marginBottom: "24px" }}>
              {[
                "You've tried multiple diets, workouts, and supplements but nothing seems to stick long-term",
                "You're dealing with PCOD, irregular cycles, or unexplained weight resistance",
                "You're planning pregnancy, currently pregnant, or recovering postpartum",
                "You want a gentle, sustainable approach rather than quick fixes that don't last",
                "You're ready to understand and heal the root cause, not just manage symptoms"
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
                    background: "var(--primary)",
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
              background: "var(--accent)",
              color: "#fff",
              padding: "18px 40px",
              borderRadius: "50px",
              fontSize: "16px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 25px rgba(161, 98, 7, 0.3)",
              transition: "all 0.3s ease",
              marginTop: "16px"
            }}
              onClick={() => navigate('/courses')}

              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.background = "var(--accent-dark)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(133, 77, 14, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(161, 98, 7, 0.3)";
              }}
            >
              Explore Support
            </button>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "100%",
              height: "100%",
              background: "var(--primary)",
              borderRadius: "32px",
              opacity: 0.1,
              filter: "blur(40px)"
            }} />
            <img
              src="hero-yoga.jpg"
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

      {/* BLOG SECTION */}
      <section
        style={{
          padding: "100px 20px",
          background: "linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(61, 122, 122, 0.1)",
              padding: "8px 20px",
              borderRadius: "50px",
              marginBottom: "20px"
            }}>
              <span style={{ color: "var(--primary)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
                INSIGHTS & STORIES
              </span>
            </div>
            <h2
              style={{
                fontSize: "48px",
                marginBottom: "20px",
                fontWeight: "800",
                color: "var(--primary)",
                lineHeight: "1.2"
              }}
            >
              From Our Blog
            </h2>
            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: "1.7"
            }}>
              Explore healing wisdom, success stories, and practical insights on your journey to hormonal wellness
            </p>
          </div>

          <div
            className="blog-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "32px",
            }}
          >
            {[
              {
                title: "Understanding PCOD: A Root Cause Approach",
                excerpt: "Discover why regulating your nervous system is the missing piece in your PCOD healing journey...",
                category: "Hormonal Health",
                readTime: "5 min read",
                image: "hero-yoga.jpg"
              },
              {
                title: "Gentle Movement for Postpartum Recovery",
                excerpt: "Learn how slow, intentional practices support your body's natural healing after childbirth...",
                category: "Postnatal Care",
                readTime: "7 min read",
                image: "hero-yoga.jpg"
              },
              {
                title: "The Power of Nervous System Regulation",
                excerpt: "How creating internal safety transforms your metabolic health and hormonal balance...",
                category: "Wellness",
                readTime: "6 min read",
                image: "hero-yoga.jpg"
              }
            ].map((post, idx) => (
              <div
                key={idx}
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  border: "1px solid rgba(0,0,0,0.04)"
                }}
                onClick={() => navigate('/blog')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 12px 35px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                }}
              >
                <div style={{
                  width: "100%",
                  height: "220px",
                  overflow: "hidden",
                  position: "relative"
                }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.3s ease"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    background: "var(--accent)",
                    color: "#fff",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "600"
                  }}>
                    {post.category}
                  </div>
                </div>

                <div style={{ padding: "28px" }}>
                  <h3 style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#1f2937",
                    marginBottom: "12px",
                    lineHeight: "1.4"
                  }}>
                    {post.title}
                  </h3>

                  <p style={{
                    color: "#6b7280",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    marginBottom: "20px"
                  }}>
                    {post.excerpt}
                  </p>

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "16px",
                    borderTop: "1px solid #f3f4f6"
                  }}>
                    <span style={{
                      color: "#9ca3af",
                      fontSize: "13px",
                      fontWeight: "500"
                    }}>
                      {post.readTime}
                    </span>
                    <div style={{
                      color: "var(--primary)",
                      fontSize: "14px",
                      fontWeight: "600",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px"
                    }}>
                      Read More
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <button
              style={{
                background: "transparent",
                color: "var(--accent)",
                padding: "16px 40px",
                borderRadius: "50px",
                fontSize: "16px",
                fontWeight: "700",
                border: "2px solid var(--accent)",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onClick={() => navigate('/blog')}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              View All Articles
            </button>
          </div>
        </div>

        {/* RESPONSIVE GRID */}
        <style>{`
          @media (max-width: 1024px) {
            .blog-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          @media (max-width: 640px) {
            .blog-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
      </section>

      {/* FAQ SECTION */}
      <section
        style={{
          padding: "100px 20px",
          background: "#ffffff",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(61, 122, 122, 0.1)",
              padding: "8px 20px",
              borderRadius: "50px",
              marginBottom: "20px"
            }}>
              <span style={{ color: "var(--primary)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
                QUESTIONS
              </span>
            </div>
            <h2
              style={{
                fontSize: "48px",
                marginBottom: "20px",
                fontWeight: "800",
                color: "var(--primary)",
                lineHeight: "1.2"
              }}
            >
              Frequently Asked Questions
            </h2>
            <p style={{
              fontSize: "18px",
              color: "#6b7280",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: "1.7"
            }}>
              Everything you need to know about starting your healing journey with us
            </p>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "40px"
          }}>
            {[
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
                question: "What equipment do I need?",
                answer: "A basic yoga mat is recommended. For some sessions, we may suggest using common household items like cushions or blankets to support your practice and ensure comfort."
              }
            ].map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  style={{
                    backgroundColor: isOpen ? "#fafafc" : "#FFFFFF",
                    borderRadius: "20px",
                    padding: "24px 28px",
                    cursor: "pointer",
                    border: isOpen ? "1px solid rgba(61, 122, 122, 0.15)" : "1px solid rgba(0,0,0,0.06)",
                    boxShadow: isOpen ? "0 8px 24px rgba(0,0,0,0.08)" : "0 2px 8px rgba(0,0,0,0.04)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen) {
                      e.currentTarget.style.borderColor = "rgba(61, 122, 122, 0.1)";
                      e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) {
                      e.currentTarget.style.borderColor = "rgba(0,0,0,0.06)";
                      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                    }
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "20px"
                  }}>
                    <h3 style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#1f2937",
                      margin: 0
                    }}>
                      {faq.question}
                    </h3>
                    <div style={{
                      flexShrink: 0,
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: isOpen ? "var(--primary)" : "rgba(61, 122, 122, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease"
                    }}>
                      <ChevronDown
                        size={20}
                        color={isOpen ? "#fff" : "var(--primary)"}
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.3s ease"
                        }}
                      />
                    </div>
                  </div>

                  <div style={{
                    maxHeight: isOpen ? "200px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.3s ease"
                  }}>
                    <p style={{
                      fontSize: "16px",
                      color: "#6b7280",
                      lineHeight: "1.7",
                      marginTop: "16px",
                      paddingTop: "16px",
                      borderTop: "1px solid rgba(0,0,0,0.06)",
                      margin: "16px 0 0 0"
                    }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <button
              style={{
                background: "transparent",
                color: "var(--accent)",
                padding: "16px 40px",
                borderRadius: "50px",
                fontSize: "16px",
                fontWeight: "700",
                border: "2px solid var(--accent)",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onClick={() => navigate('/faq')}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(161, 98, 7, 0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              View All FAQs
            </button>
          </div>
        </div>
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
            background: "rgba(61, 122, 122, 0.867)",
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
              textShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            Ready to Regulate First — and Restore Naturally?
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
            Your body knows how to heal. Let us help you create the conditions for that healing to unfold.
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
                background: "var(--accent)",
                color: "white",
                padding: "20px 50px",
                borderRadius: "50px",
                fontSize: "17px",
                fontWeight: "700",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
                transition: "all 0.3s ease",
              }}
              onClick={() => navigate('/method')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.background = "var(--accent-dark)";
                e.currentTarget.style.boxShadow =
                  "0 20px 45px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.boxShadow =
                  "0 15px 35px rgba(0,0,0,0.2)";
              }}
            >
              Explore
            </button>

            <button
              style={{
                background: "transparent",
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
              onClick={() => navigate('/contact')}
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
              Contact
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;