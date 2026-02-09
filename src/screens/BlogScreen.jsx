import { Quote, Heart, Users, Baby, Sparkles } from "lucide-react";

const BlogScreen = () => {
  const stories = [
    {
      id: 1,
      testimonial: "After 5 years of struggling with PCOD, I finally found something that works. The Regulate & Restore method helped me lose 12 kgs naturally and my cycles are regular for the first time in years. I never thought gentle could be this powerful.",
      name: "Priya Sharma",
      program: "PCOD Program Graduate",
      initial: "P",
      icon: <Heart size={24} color="rgba(61, 122, 122, 0.867)" />
    },
    {
      id: 2,
      testimonial: "My husband and I did the couples program while trying to conceive. Not only did it bring us closer, but we conceived naturally after the program. The shared practices became our daily ritual that we still continue.",
      name: "Ananya & Rahul Mehta",
      program: "Couples Program",
      initial: "A",
      icon: <Users size={24} color="rgba(61, 122, 122, 0.867)" />
    },
    {
      id: 3,
      testimonial: "The postnatal program saved my sanity. At 4 months postpartum, I was anxious and exhausted. The gentle approach helped me heal my diastasis, manage my emotions, and finally feel like myself again. Life-changing.",
      name: "Sneha Krishnan",
      program: "Postnatal Recovery",
      initial: "S",
      icon: <Baby size={24} color="rgba(61, 122, 122, 0.867)" />
    }
  ];

  return (
    <div style={{ 
      fontFamily: "Inter, sans-serif", 
      color: "#1f2937", 
      background: "linear-gradient(180deg, #faf8ff 0%, #ffffff 100%)",
      minHeight: "100vh"
    }}>
      {/* HEADER SECTION */}
      <section style={{
        padding: "140px 20px 80px",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(61, 122, 122, 0.867)",
            padding: "10px 24px",
            borderRadius: "50px",
            marginBottom: "24px",
            boxShadow: "0 10px 30px rgba(61, 122, 122, 0.3)"
          }}>
            <Sparkles size={18} color="#fff" />
            <span style={{ 
              color: "#fff", 
              fontSize: "14px", 
              fontWeight: "700", 
              letterSpacing: "1px" 
            }}>
              SUCCESS STORIES
            </span>
          </div>
          
          <h1 style={{
            fontSize: "56px",
            fontWeight: "800",
            background: "rgba(61, 122, 122, 0.867)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "24px",
            fontFamily: "'Playfair Display', serif",
            lineHeight: "1.2"
          }}>
            Real Transformations, Real Women
          </h1>
          
          <p style={{
            fontSize: "19px",
            color: "#6B7280",
            maxWidth: "760px",
            margin: "0 auto",
            lineHeight: "1.8"
          }}>
            Every story inspires us to keep doing this work. These are real women who 
            have transformed their lives through the Regulate & Restore Method.
          </p>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION */}
      <section style={{
        padding: "80px 20px",
        background: "#ffffff"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px"
          }}>
            {stories.map((story) => (
              <div
                key={story.id}
                style={{
                  background: "#ffffff",
                  padding: "40px 32px",
                  borderRadius: "28px",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "default"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 25px 60px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.08)";
                }}
              >
                {/* Quote icon */}
                <div style={{
                  position: "absolute",
                  top: "24px",
                  right: "24px",
                  opacity: "0.08"
                }}>
                  <Quote size={48} color="rgba(61, 122, 122, 0.867)" />
                </div>

                {/* Testimonial */}
                <div style={{
                  marginBottom: "32px"
                }}>
                  <p style={{
                    fontSize: "17px",
                    lineHeight: "1.7",
                    color: "#374151",
                    fontStyle: "italic",
                    margin: "0"
                  }}>
                    "{story.testimonial}"
                  </p>
                </div>

                {/* Author section */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px"
                }}>
                  {/* Avatar with initial */}
                  <div style={{
                    width: "56px",
                    height: "56px",
                    background: "rgba(61, 122, 122, 0.867)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "20px",
                    fontWeight: "700",
                    flexShrink: 0
                  }}>
                    {story.initial}
                  </div>

                  {/* Name and program */}
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#1f2937",
                      margin: "0 0 6px 0"
                    }}>
                      {story.name}
                    </h4>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}>
                      {story.icon}
                      <p style={{
                        fontSize: "15px",
                        color: "#6B7280",
                        margin: "0",
                        fontWeight: "600"
                      }}>
                        {story.program}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  right: "0",
                  height: "4px",
                  background: "rgba(61, 122, 122, 0.867)"
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{
        padding: "80px 20px",
        background: "linear-gradient(180deg, #f0fdf9 0%, #ffffff 100%)",
        textAlign: "center"
      }}>
        <div style={{
          maxWidth: "800px",
          margin: "0 auto"
        }}>
          <h2 style={{
            fontSize: "48px",
            fontWeight: "800",
            background: "rgba(61, 122, 122, 0.867)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "24px",
            fontFamily: "'Playfair Display', serif",
            lineHeight: "1.3"
          }}>
            Ready to Write Your Success Story?
          </h2>
          <p style={{
            fontSize: "18px",
            color: "#6B7280",
            marginBottom: "40px",
            lineHeight: "1.7",
            maxWidth: "600px",
            margin: "0 auto 40px"
          }}>
            Join thousands of women who have transformed their lives through our gentle, 
            science-backed approach to wellness and healing.
          </p>
          <button
            style={{
              background: "rgba(61, 122, 122, 0.867)",
              color: "white",
              border: "none",
              borderRadius: "50px",
              padding: "18px 40px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 10px 30px rgba(61, 122, 122, 0.3)",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 15px 50px rgba(61, 122, 122, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 10px 30px rgba(61, 122, 122, 0.3)";
            }}
          >
            <Sparkles size={18} />
            Explore Our Programs
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlogScreen;
