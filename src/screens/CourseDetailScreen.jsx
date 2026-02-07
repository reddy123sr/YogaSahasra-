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
          <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "#667eea" }}>Course Not Found</h1>
          <button 
            onClick={() => navigate('/courses')}
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              padding: "16px 32px",
              borderRadius: "50px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600"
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
        { icon: <Target size={24} color="#8B5CF6" />, title: "PCOD Symptom Relief", desc: "Reduce irregular periods, acne, and hormonal imbalances" },
        { icon: <Heart size={24} color="#EC4899" />, title: "Sustainable Weight Loss", desc: "Gradual, lasting weight management through metabolic healing" },
        { icon: <Zap size={24} color="#10B981" />, title: "Energy & Clarity", desc: "Improved mental clarity, reduced fatigue and better sleep" },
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
        { icon: <Heart size={24} color="#8B5CF6" />, title: "Stronger Bond", desc: "Deepen emotional connection and mutual understanding" },
        { icon: <Target size={24} color="#EC4899" />, title: "Shared Wellness", desc: "Build healthy habits and routines together" },
        { icon: <Zap size={24} color="#10B981" />, title: "Stress Relief", desc: "Reduce relationship stress and improve communication" },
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
        { icon: <Heart size={24} color="#8B5CF6" />, title: "Safe Practice", desc: "Pregnancy-safe poses with expert guidance and modifications" },
        { icon: <Target size={24} color="#EC4899" />, title: "Comfort & Relief", desc: "Ease pregnancy discomfort and improve physical wellbeing" },
        { icon: <Zap size={24} color="#10B981" />, title: "Emotional Calm", desc: "Reduce anxiety and build confidence for childbirth" },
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
        { icon: <Heart size={24} color="#8B5CF6" />, title: "Gentle Recovery", desc: "Safe healing for post-pregnancy body and mind" },
        { icon: <Target size={24} color="#EC4899" />, title: "Core Restoration", desc: "Rebuild core and pelvic floor strength safely" },
        { icon: <Zap size={24} color="#10B981" />, title: "Energy Revival", desc: "Restore vitality, confidence and mental clarity" },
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
      fontFamily: "Inter, sans-serif", 
      color: "#1f2937",
      paddingTop: "120px",
      background: "linear-gradient(180deg, #faf8ff 0%, #ffffff 100%)"
    }}>
      {/* Back Button */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px 40px" }}>
        <button
          onClick={() => navigate('/courses')}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "transparent",
            color:"#fff",
            border: "1px solid rgba(61, 122, 122, 0.867)",
            padding: "12px 20px",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontSize: "14px",
            fontWeight: "500",
            color: "rgba(61, 122, 122, 0.867)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(61, 122, 122, 0.867)";
            e.currentTarget.style.borderColor = "#fff";
            e.currentTarget.style.color="#fff"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.borderColor = "rgba(61, 122, 122, 0.867)";
            e.currentTarget.style.color="rgba(61, 122, 122, 0.867)"
          }}
        >
          <ArrowLeft size={16} />
          Back to Courses
        </button>
      </div>

      {/* Hero Section */}
      <section style={{ padding: "0 20px 80px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center"
          }}>
            {/* Left Content */}
            <div>
              <div style={{
                display: "inline-block",
                background:"#fff",
                //background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                padding: "8px 20px",
                border:"2px solid rgba(61, 122, 122, 0.867)",
                borderRadius: "50px",
                marginBottom: "24px"
              }}>
                <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px" }}>
                  REGULATE & RESTORE™ PROGRAM {course.id}
                </span>
              </div>
              
              <h1 style={{
                fontSize: "48px",
                fontWeight: "800",
                marginBottom: "24px",
                background:"rgba(61, 122, 122, 0.867)",
                //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "'Playfair Display', serif",
                lineHeight: "1.2"
              }}>
                {course.title}
              </h1>

              <p style={{
                fontSize: "18px",
                color: "#4b5563",
                lineHeight: "1.8",
                marginBottom: "32px"
              }}>
                {course.description}
              </p>

              {/* Meta Info */}
              <div style={{
                display: "flex",
                gap: "24px",
                marginBottom: "32px",
                flexWrap: "wrap"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Clock size={20} color="rgba(61, 122, 122, 0.867)" />
                  <span style={{ fontSize: "15px", color: "#374151", fontWeight: "500" }}>
                    {details.schedule}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Users size={20} color="rgba(61, 122, 122, 0.867)" />
                  <span style={{ fontSize: "15px", color: "#374151", fontWeight: "500" }}>
                    {details.level}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Star size={20} color="rgba(61, 122, 122, 0.867)" />
                  <span style={{ fontSize: "15px", color: "#374151", fontWeight: "500" }}>
                    {details.price}
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button style={{
                  background:"rgba(61, 122, 122, 0.867)",
                  //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  padding: "18px 40px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 15px 30px rgba(102,126,234,0.4)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(102,126,234,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 15px 30px rgba(102,126,234,0.4)";
                }}
                >
                  Enroll Now
                </button>
                
                <button style={{
                  background: "transparent",
                  color: "rgba(61, 122, 122, 0.867)",
                  padding: "18px 40px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: "600",
                  border: "2px solid rgba(61, 122, 122, 0.867)",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(61, 122, 122, 0.867)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(61, 122, 122, 0.867)";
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
                top: "-20px",
                right: "-20px",
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                borderRadius: "32px",
                opacity: 0.2,
                filter: "blur(30px)"
              }} />
              <img
                src={course.thumbnail}
                alt={course.title}
                style={{
                  width: "100%",
                  height: "400px",
                  objectFit: "cover",
                  borderRadius: "32px",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
                  position: "relative",
                  zIndex: 1
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: "80px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "36px",
            fontWeight: "800",
            textAlign: "center",
            marginBottom: "30px",
            background:"rgba(61, 122, 122, 0.867)",
            //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Who This Program Is Best For
          </h2>
          
          <div style={{
            background: "#faf8ff",
            padding: "40px",
            borderRadius: "20px",
            marginBottom: "60px",
            border: "1px solid #f3f4f6"
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px"
            }}>
              {details.bestFor.map((item, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 0"
                }}>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867), rgba(61, 122, 122, 0.867))",
                    borderRadius: "50%",
                    flexShrink: 0
                  }} />
                  <span style={{ fontSize: "16px", color: "#374151", fontWeight: "500" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h2 style={{
            fontSize: "36px",
            fontWeight: "800",
            textAlign: "center",
            marginBottom: "50px",
            background:"rgba(61, 122, 122, 0.867)",
            //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Key Benefits
          </h2>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px"
          }}>
            {details.benefits.map((benefit, idx) => (
              <div key={idx} style={{
                padding: "30px",
                background: "#fafafa",
                borderRadius: "20px",
                textAlign: "center",
                border: "1px solid #f3f4f6",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              >
                <div style={{
                  width: "60px",
                  height: "60px",
                
                  background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867), #e5e7eb)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px"
                }}>
                  {benefit.icon}
                </div>
                <h3 style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  marginBottom: "12px",
                  color: "#1f2937"
                }}>
                  {benefit.title}
                </h3>
                <p style={{
                  color: "#6b7280",
                  lineHeight: "1.6"
                }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section style={{ padding: "80px 20px", background: "linear-gradient(180deg, #faf8ff 0%, #ffffff 100%)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "start"
          }}>
            {/* Features List */}
            <div>
              <h2 style={{
                fontSize: "32px",
                fontWeight: "800",
                marginBottom: "20px",
                color: "#1f2937"
              }}>
                Regulate & Restore™ Framework
              </h2>
              
              <p style={{
                fontSize: "16px",
                color: "#6b7280",
                marginBottom: "30px",
                lineHeight: "1.6"
              }}>
                This program follows our signature method to first regulate imbalances, then restore optimal function.
              </p>
              
              <div style={{ marginBottom: "40px" }}>
                {details.features.map((feature, idx) => (
                  <div key={idx} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    marginBottom: "16px"
                  }}>
                    <CheckCircle size={20} color="#10B981" style={{ marginTop: "2px", flexShrink: 0 }} />
                    <span style={{ fontSize: "16px", color: "#374151", lineHeight: "1.6" }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Program Highlights */}
            <div>
              <h2 style={{
                fontSize: "32px",
                fontWeight: "800",
                marginBottom: "30px",
                color: "#1f2937"
              }}>
                Special Features
              </h2>
              
              <div style={{
                background: "#ffffff",
                padding: "30px",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6"
              }}>
                {details.highlights.map((highlight, idx) => (
                  <div key={idx} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: idx === details.highlights.length - 1 ? "0" : "20px",
                    padding: "12px 0",
                    borderBottom: idx === details.highlights.length - 1 ? "none" : "1px solid #f3f4f6"
                  }}>
                    <div style={{
                      width: "8px",
                      height: "8px",
                      background: "linear-gradient(135deg, rgba(61, 122, 122, 0.867), rgba(61, 122, 122, 0.867))",
                      borderRadius: "50%"
                    }} />
                    <span style={{ fontSize: "15px", color: "#374151", fontWeight: "500" }}>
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
        padding: "100px 20px",
        background:"rgba(61, 122, 122, 0.867)",
        //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "42px",
            fontWeight: "800",
            color: "#ffffff",
            marginBottom: "24px",
            fontFamily: "'Playfair Display', serif"
          }}>
            Ready to Regulate & Restore?
          </h2>
          
          <p style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: "1.7",
            marginBottom: "40px"
          }}>
            Join thousands of women who have transformed their lives with our Regulate & Restore™ method. 
            Start your personalized journey to wellness and healing today.
          </p>
          
          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              background: "#ffffff",
              color: "rgba(61, 122, 122, 0.867)",
              padding: "20px 50px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.2)";
            }}
            >
              Enroll Now - {details.price}
            </button>
            
            <button style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(10px)",
              color: "#ffffff",
              padding: "20px 50px",
              borderRadius: "50px",
              fontSize: "18px",
              fontWeight: "600",
              border: "2px solid rgba(255,255,255,0.3)",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.15)";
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