import { Quote, Heart, Users, Baby, Sparkles } from "lucide-react";

const BlogScreen = () => {
  const stories = [
    {
      id: 1,
      testimonial: "After 5 years of struggling with PCOD, I finally found something that works. The Regulate & Restore method helped me lose 12 kgs naturally and my cycles are regular for the first time in years. I never thought gentle could be this powerful.",
      name: "Priya Sharma",
      program: "PCOD Program Graduate",
      initial: "P",
      icon: <Heart size={20} color="var(--primary)" />
    },
    {
      id: 2,
      testimonial: "My husband and I did the couples program while trying to conceive. Not only did it bring us closer, but we conceived naturally after the program. The shared practices became our daily ritual that we still continue.",
      name: "Ananya & Rahul Mehta",
      program: "Couples Program",
      initial: "A",
      icon: <Users size={20} color="var(--primary)" />
    },
    {
      id: 3,
      testimonial: "The postnatal program saved my sanity. At 4 months postpartum, I was anxious and exhausted. The gentle approach helped me heal my diastasis, manage my emotions, and finally feel like myself again. Life-changing.",
      name: "Sneha Krishnan",
      program: "Postnatal Recovery",
      initial: "S",
      icon: <Baby size={20} color="var(--primary)" />
    }
  ];

  return (
    <div style={{
      color: "var(--text-dark)",
      background: "#ffffff",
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
            gap: "12px",
            background: "rgba(61, 122, 122, 0.05)",
            padding: "12px 28px",
            borderRadius: "50px",
            marginBottom: "32px",
            border: "1px solid rgba(61, 122, 122, 0.1)"
          }}>
            <Sparkles size={18} color="var(--primary)" />
            <span style={{
              color: "var(--primary)",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "1.5px"
            }}>
              SUCCESS STORIES
            </span>
          </div>

          <h1 style={{
            fontSize: "64px",
            fontWeight: "800",
            color: "var(--primary)",
            marginBottom: "28px",
            lineHeight: "1.2"
          }}>
            Real Transformations, Real Women
          </h1>

          <p style={{
            fontSize: "20px",
            color: "var(--text-light)",
            maxWidth: "760px",
            margin: "0 auto",
            lineHeight: "1.8",
            fontWeight: "300"
          }}>
            Every story inspires us to keep doing this work. These are real women who
            have transformed their lives through the Regulate & Restore™ Method.
          </p>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION */}
      <section style={{
        padding: "80px 20px 120px",
        background: "#ffffff"
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "40px"
          }}>
            {stories.map((story) => (
              <div
                key={story.id}
                style={{
                  background: "#ffffff",
                  padding: "50px 48px",
                  borderRadius: "32px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.03)",
                  border: "1px solid rgba(0,0,0,0.02)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "default"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 30px 70px rgba(61, 122, 122, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(61, 122, 122, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.03)";
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.02)";
                }}
              >
                {/* Quote icon */}
                <div style={{
                  position: "absolute",
                  top: "32px",
                  right: "32px",
                  opacity: "0.1"
                }}>
                  <Quote size={56} color="var(--primary)" />
                </div>

                {/* Testimonial */}
                <div style={{
                  marginBottom: "40px",
                  position: "relative",
                  zIndex: 1
                }}>
                  <p style={{
                    fontSize: "18px",
                    lineHeight: "1.8",
                    color: "var(--text-dark)",
                    fontStyle: "italic",
                    margin: "0",
                    fontWeight: "400"
                  }}>
                    "{story.testimonial}"
                  </p>
                </div>

                {/* Author section */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px"
                }}>
                  {/* Avatar with initial */}
                  <div style={{
                    width: "60px",
                    height: "60px",
                    background: "var(--primary)",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "22px",
                    fontWeight: "800",
                    flexShrink: 0,
                    boxShadow: "0 10px 20px rgba(61, 122, 122, 0.2)"
                  }}>
                    {story.initial}
                  </div>

                  {/* Name and program */}
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "var(--primary)",
                      margin: "0 0 6px 0"
                    }}>
                      {story.name}
                    </h4>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px"
                    }}>
                      <div style={{ color: "var(--accent)" }}>{story.icon}</div>
                      <p style={{
                        fontSize: "14px",
                        color: "var(--text-light)",
                        margin: "0",
                        fontWeight: "600",
                        letterSpacing: "0.5px"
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
                  height: "6px",
                  background: "var(--accent)"
                }} />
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
        {/* Decorative Elements */}
        <div style={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "50%"
        }} />

        <div style={{
          maxWidth: "800px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1
        }}>
          <h2 style={{
            fontSize: "52px",
            fontWeight: "800",
            color: "#ffffff",
            marginBottom: "28px",
            lineHeight: "1.2"
          }}>
            Ready to Write Your Success Story?
          </h2>
          <p style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.9)",
            marginBottom: "48px",
            lineHeight: "1.8",
            maxWidth: "600px",
            margin: "0 auto 48px",
            fontWeight: "300"
          }}>
            Join thousands of women who have transformed their lives through our gentle,
            science-backed approach to wellness and healing.
          </p>
          <button
            style={{
              background: "var(--accent)",
              color: "white",
              border: "none",
              borderRadius: "50px",
              padding: "22px 60px",
              fontSize: "18px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.background = "var(--accent-dark)";
              e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.2)";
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

export default BlogScreen;
