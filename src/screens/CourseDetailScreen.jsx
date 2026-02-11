import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, CheckCircle, Star, Heart, Target, Zap } from 'lucide-react';
import coursesData from '../data/coursesData';

const CourseDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = coursesData.find(c => c.id === parseInt(id));

  if (!course) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 20px"
      }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "var(--primary)" }}>Course Not Found</h1>
          <button
            onClick={() => navigate('/courses')}
            style={{
              background: "var(--accent)",
              color: "#fff",
              padding: "16px 32px",
              borderRadius: "50px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "700",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
            }}
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  // Extended course data for detailed view
  const courseDetails = {
    1: {
      features: [
        "8-week structured program with progressive practices",
        "PCOD/PCOS-specific yoga sequences and breathing techniques",
        "Insulin resistance management through mindful movement",
        "Digestive balance and gut health practices",
        "Stress response regulation and nervous system care",
        "Hormonal balance support and cycle regulation",
        "Sustainable weight loss without restrictive dieting",
        "Body confidence building and mindset work"
      ],
      benefits: [
        { icon: <Target size={24} color="var(--primary)" />, title: "PCOD Symptom Relief", desc: "Reduce irregular periods, acne, and hormonal imbalances" },
        { icon: <Heart size={24} color="var(--primary)" />, title: "Sustainable Weight Loss", desc: "Gradual, lasting weight management through metabolic healing" },
        { icon: <Zap size={24} color="var(--primary)" />, title: "Energy & Clarity", desc: "Improved mental clarity, reduced fatigue and better sleep" },
      ],
      schedule: "3-4 sessions per week • 45-60 minutes each • Flexible timing",
      level: "Beginner to Intermediate",
      price: "₹4,999",
      highlights: [
        "Recorded sessions for lifetime access",
        "PCOD-specific nutritional guidance",
        "Insulin sensitivity improvement protocols",
        "Progress tracking and cycle monitoring tools"
      ],
      bestFor: [
        "Women with PCOD/PCOS",
        "Irregular or painful periods",
        "Weight gain resistant to diet and exercise",
        "Hormonal imbalance and fatigue"
      ]
    },
    2: {
      features: [
        "Couple-focused yoga sessions and partner practices",
        "Shared stress management and communication techniques",
        "Synchronized breathing and mindfulness exercises",
        "Sleep and lifestyle rhythm optimization for couples",
        "Emotional reactivity regulation practices",
        "Physical health and fitness routines for partners",
        "Mutual support system building",
        "Long-term wellbeing and parenthood preparation"
      ],
      benefits: [
        { icon: <Heart size={24} color="var(--primary)" />, title: "Stronger Bond", desc: "Deepen emotional connection and mutual understanding" },
        { icon: <Target size={24} color="var(--primary)" />, title: "Shared Wellness", desc: "Build healthy habits and routines together" },
        { icon: <Zap size={24} color="var(--primary)" />, title: "Stress Relief", desc: "Reduce relationship stress and improve communication" },
      ],
      schedule: "2-3 partner sessions per week • 45-60 minutes • Evening preferred",
      level: "All Levels (Partner-friendly)",
      price: "₹5,999",
      highlights: [
        "Partner yoga sequences and modifications",
        "Communication and conflict resolution tools",
        "Shared goal setting and progress tracking",
        "Preparation for major life transitions"
      ],
      bestFor: [
        "Couples experiencing stress or lifestyle imbalance",
        "Partners wanting to build healthy routines together",
        "Couples preparing for long-term wellbeing or parenthood"
      ]
    },
    3: {
      features: [
        "Trimester-specific yoga sequences and modifications",
        "Safe prenatal breathing and stress management techniques",
        "Posture improvement for pregnancy comfort",
        "Sleep quality enhancement practices",
        "Anxiety and stress regulation methods",
        "Physical comfort and pain relief techniques",
        "Emotional stability and mood support",
        "Mother-baby bonding and connection practices"
      ],
      benefits: [
        { icon: <Heart size={24} color="var(--primary)" />, title: "Safe Practice", desc: "Pregnancy-safe poses with expert guidance and modifications" },
        { icon: <Target size={24} color="var(--primary)" />, title: "Comfort & Relief", desc: "Ease pregnancy discomfort and improve physical wellbeing" },
        { icon: <Zap size={24} color="var(--primary)" />, title: "Emotional Calm", desc: "Reduce anxiety and build confidence for childbirth" },
      ],
      schedule: "2-3 sessions per week • 30-45 minutes • Morning or evening",
      level: "Beginner Friendly (Prenatal Specific)",
      price: "₹3,499",
      highlights: [
        "Trimester-wise progression and safety protocols",
        "Preparation for labor and delivery",
        "Partner support and involvement guidance",
        "Postpartum transition preparation"
      ],
      bestFor: [
        "Pregnant women seeking safe prenatal yoga",
        "Mothers-to-be wanting emotional calm and body awareness",
        "Women preparing mind and body for childbirth"
      ]
    },
    4: {
      features: [
        "Gentle postnatal recovery and rehabilitation practices",
        "Nervous system exhaustion healing techniques",
        "Hormonal fluctuation management and support",
        "Core and pelvic stability restoration",
        "Safe strength building and mobility improvement",
        "Energy restoration and fatigue management",
        "Natural weight loss as healing outcome",
        "New mother support and confidence building"
      ],
      benefits: [
        { icon: <Heart size={24} color="var(--primary)" />, title: "Gentle Recovery", desc: "Safe healing for post-pregnancy body and mind" },
        { icon: <Target size={24} color="var(--primary)" />, title: "Core Restoration", desc: "Rebuild core and pelvic floor strength safely" },
        { icon: <Zap size={24} color="var(--primary)" />, title: "Energy Revival", desc: "Restore vitality, confidence and mental clarity" },
      ],
      schedule: "2-3 sessions per week • 30-45 minutes • Flexible timing",
      level: "Postnatal Specific (All experience levels)",
      price: "₹3,799",
      highlights: [
        "Safe return to fitness and exercise",
        "Diastasis recti healing guidance",
        "Breastfeeding-friendly positions and modifications",
        "New mom community support and encouragement"
      ],
      bestFor: [
        "New mothers after delivery",
        "Women recovering from pregnancy and childbirth",
        "Mothers experiencing fatigue or hormonal imbalance"
      ]
    }
  };

  const details = courseDetails[course.id] || courseDetails[1];

  return (
    <div style={{
      color: "var(--text-dark)",
      paddingTop: "120px",
      background: "#ffffff"
    }}>
      {/* Back Button */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px 40px" }}>
        <button
          onClick={() => navigate('/courses')}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#fff",
            color: "var(--primary)",
            border: "1px solid rgba(61, 122, 122, 0.2)",
            padding: "12px 24px",
            borderRadius: "50px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontSize: "14px",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--primary)";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.color = "var(--primary)";
          }}
        >
          <ArrowLeft size={16} />
          Back to Courses
        </button>
      </div>

      {/* Hero Section */}
      <section style={{ padding: "0 20px 100px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center"
          }}>
            {/* Left Content */}
            <div>
              <div style={{
                display: "inline-block",
                background: "rgba(61, 122, 122, 0.05)",
                padding: "10px 24px",
                borderRadius: "50px",
                marginBottom: "32px",
                border: "1px solid rgba(61, 122, 122, 0.1)"
              }}>
                <span style={{ color: "var(--primary)", fontSize: "14px", fontWeight: "700", letterSpacing: "1px" }}>
                  REGULATE & RESTORE™ PROGRAM {course.id}
                </span>
              </div>

              <h1 style={{
                fontSize: "52px",
                fontWeight: "800",
                marginBottom: "28px",
                color: "var(--primary)",
                lineHeight: "1.2"
              }}>
                {course.title}
              </h1>

              <p style={{
                fontSize: "18px",
                color: "var(--text-light)",
                lineHeight: "1.8",
                marginBottom: "40px",
                fontWeight: "300"
              }}>
                {course.description}
              </p>

              {/* Meta Info */}
              <div style={{
                display: "flex",
                gap: "32px",
                marginBottom: "48px",
                flexWrap: "wrap",
                background: "#fafafc",
                padding: "24px",
                borderRadius: "24px",
                border: "1px solid rgba(0,0,0,0.02)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Clock size={20} color="var(--primary)" />
                  <span style={{ fontSize: "15px", color: "var(--text-dark)", fontWeight: "600" }}>
                    {details.schedule}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Users size={20} color="var(--primary)" />
                  <span style={{ fontSize: "15px", color: "var(--text-dark)", fontWeight: "600" }}>
                    {details.level}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Star size={20} color="var(--accent-dark)" fill="var(--accent-dark)" />
                  <span style={{ fontSize: "15px", color: "var(--text-dark)", fontWeight: "700" }}>
                    {details.price}
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <button style={{
                  background: "var(--accent)",
                  color: "#fff",
                  padding: "20px 48px",
                  borderRadius: "50px",
                  fontSize: "17px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 10px 25px rgba(234, 179, 8, 0.2)"
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.background = "var(--accent-dark)";
                    e.currentTarget.style.boxShadow = "0 15px 35px rgba(234, 179, 8, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.background = "var(--accent)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(234, 179, 8, 0.2)";
                  }}
                >
                  Enroll Now
                </button>

                <button style={{
                  background: "transparent",
                  color: "var(--primary)",
                  padding: "20px 48px",
                  borderRadius: "50px",
                  fontSize: "17px",
                  fontWeight: "600",
                  border: "2px solid var(--primary)",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--primary)";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--primary)";
                  }}
                >
                  Free Trial
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div style={{ position: "relative" }}>
              <div style={{
                position: "absolute",
                top: "20px",
                right: "-20px",
                width: "100%",
                height: "100%",
                background: "var(--primary)",
                borderRadius: "32px",
                opacity: 0.1,
              }} />
              <img
                src={course.thumbnail}
                alt={course.title}
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  borderRadius: "32px",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
                  position: "relative",
                  zIndex: 1
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: "100px 20px", background: "#fdfdfd" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "42px",
            fontWeight: "800",
            textAlign: "center",
            marginBottom: "40px",
            color: "var(--primary)"
          }}>
            Who This Program Is Best For
          </h2>

          <div style={{
            background: "#ffffff",
            padding: "60px 48px",
            borderRadius: "32px",
            marginBottom: "100px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.03)",
            border: "1px solid rgba(0,0,0,0.02)"
          }}>
            <div style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              display: "grid",
              gap: "30px"
            }}>
              {details.bestFor.map((item, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "16px 20px",
                  background: "#fafafc",
                  borderRadius: "16px"
                }}>
                  <CheckCircle size={22} color="var(--primary)" />
                  <span style={{ fontSize: "16px", color: "var(--text-dark)", fontWeight: "600" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h2 style={{
            fontSize: "42px",
            fontWeight: "800",
            textAlign: "center",
            marginBottom: "60px",
            color: "var(--primary)"
          }}>
            Key Benefits
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "40px"
          }}>
            {details.benefits.map((benefit, idx) => (
              <div key={idx} style={{
                padding: "40px",
                background: "#ffffff",
                borderRadius: "24px",
                textAlign: "center",
                border: "1px solid rgba(0,0,0,0.03)",
                transition: "all 0.4s ease",
                boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(61, 122, 122, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)";
                }}
              >
                <div style={{
                  width: "70px",
                  height: "70px",
                  background: "rgba(61, 122, 122, 0.05)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 28px"
                }}>
                  {benefit.icon}
                </div>
                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  marginBottom: "16px",
                  color: "var(--primary)"
                }}>
                  {benefit.title}
                </h3>
                <p style={{
                  color: "var(--text-light)",
                  lineHeight: "1.7",
                  fontWeight: "300"
                }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section style={{ padding: "100px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "100px",
            alignItems: "start"
          }}>
            {/* Features List */}
            <div>
              <h2 style={{
                fontSize: "36px",
                fontWeight: "800",
                marginBottom: "24px",
                color: "var(--primary)"
              }}>
                Regulate & Restore™ Framework
              </h2>

              <p style={{
                fontSize: "18px",
                color: "var(--text-light)",
                marginBottom: "40px",
                lineHeight: "1.8",
                fontWeight: "300"
              }}>
                This program follows our signature method to first regulate imbalances, then restore optimal function.
              </p>

              <div style={{ marginBottom: "40px" }}>
                {details.features.map((feature, idx) => (
                  <div key={idx} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    marginBottom: "20px"
                  }}>
                    <div style={{ marginTop: "4px" }}>
                      <CheckCircle size={22} color="var(--primary)" />
                    </div>
                    <span style={{ fontSize: "16px", color: "var(--text-dark)", lineHeight: "1.6", fontWeight: "300" }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Program Highlights */}
            <div>
              <h2 style={{
                fontSize: "36px",
                fontWeight: "800",
                marginBottom: "40px",
                color: "var(--primary)"
              }}>
                Special Features
              </h2>

              <div style={{
                background: "var(--primary)",
                padding: "50px",
                borderRadius: "32px",
                boxShadow: "0 20px 50px rgba(61, 122, 122, 0.2)",
                color: "#fff"
              }}>
                {details.highlights.map((highlight, idx) => (
                  <div key={idx} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    marginBottom: idx === details.highlights.length - 1 ? "0" : "24px",
                    paddingBottom: idx === details.highlights.length - 1 ? "0" : "24px",
                    borderBottom: idx === details.highlights.length - 1 ? "none" : "1px solid rgba(255,255,255,0.1)"
                  }}>
                    <div style={{
                      width: "10px",
                      height: "10px",
                      background: "var(--accent)",
                      borderRadius: "50%",
                      flexShrink: 0
                    }} />
                    <span style={{ fontSize: "16px", color: "#ffffff", fontWeight: "500" }}>
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{
        padding: "120px 20px",
        background: "var(--primary)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative Element */}
        <div style={{
          position: "absolute",
          top: "-50px",
          left: "-50px",
          width: "300px",
          height: "300px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "50%",
        }} />

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{
            fontSize: "48px",
            fontWeight: "800",
            color: "#ffffff",
            marginBottom: "28px",
            lineHeight: "1.2"
          }}>
            Ready to Regulate & Restore?
          </h2>

          <p style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: "1.8",
            marginBottom: "48px",
            fontWeight: "300"
          }}>
            Join thousands of women who have transformed their lives with our Regulate & Restore™ method.
            Start your personalized journey to wellness and healing today.
          </p>

          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              background: "var(--accent)",
              color: "#fff",
              padding: "22px 60px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.background = "var(--accent-dark)";
                e.currentTarget.style.boxShadow = "0 20px 45px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.2)";
              }}
            >
              Enroll Now - {details.price}
            </button>

            <button style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              color: "#ffffff",
              padding: "22px 60px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "600",
              border: "1px solid rgba(255,255,255,0.3)",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetailScreen;