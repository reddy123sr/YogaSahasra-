import { Play, Users, Heart, Zap, Target } from "lucide-react";
import coursesData from "../data/coursesData";

const HomeScreen = () => {
  const features = [
    {
      icon: <Heart size={42} color="#059669" />,
      title: "Nervous System Regulation",
      description: "Calm the nervous system and create internal safety for sustainable healing and transformation.",
    },
    {
      icon: <Users size={42} color="#059669" />,
      title: "Hormonal Balance",
      description: "Support hormonal communication and metabolic health through mindful, consistent practice.",
    },
    {
      icon: <Target size={42} color="#059669" />,
      title: "Reproductive Wellbeing",
      description: "Build strength, stability, and awareness for preconception, prenatal, and postnatal care.",
    },
    {
      icon: <Zap size={42} color="#059669" />,
      title: "Stress Reduction",
      description: "Release chronic stress and fatigue while cultivating emotional grounding and resilience.",
    },
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1f2937" }}>
      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          padding: "120px 20px",
          background:
            "linear-gradient(135deg, #ecfdf5 0%, #ffffff 60%)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* LEFT */}
          <div>
            <h1
              style={{
                fontSize: "56px",
                lineHeight: "1.1",
                fontWeight: "800",
                marginBottom: "20px",
              }}
            >
              Yogasahasra
            </h1>
            <h2 style={{
              fontSize: "32px",
              color: "#059669",
              marginBottom: "20px",
              fontWeight: "600"
            }}>
              Regulate. Restore. Reconnect.
            </h2>

            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                maxWidth: "520px",
                marginBottom: "32px",
              }}
            >
              Yogasahasra is a women-centric online yoga and wellness platform guided by the Regulate & Restore Method — a holistic approach designed to support weight balance, hormonal health, reproductive wellbeing, and nervous system regulation.
            </p>

            <div style={{ display: "flex", gap: "20px" }}>
              <button
                style={{
                  background: "#059669",
                  color: "#fff",
                  padding: "16px 36px",
                  borderRadius: "999px",
                  fontSize: "16px",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 15px 30px rgba(5,150,105,0.25)",
                }}
              >
                Explore the Regulate & Restore Method
              </button>

              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "transparent",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#059669",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  }}
                >
                  <Play size={18} />
                </span>
                View Our Programs
              </button>
            </div>

            <div
              style={{
                marginTop: "40px",
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex" }}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg, #34d399, #059669)",
                      border: "3px solid #fff",
                      marginLeft: "-10px",
                    }}
                  />
                ))}
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "24px" }}>2300+</h3>
                <p style={{ margin: 0, color: "#6b7280" }}>
                  Women Supported
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src="yoga.png"
              alt="Yoga"
              style={{
                width: "100%",
                height: "520px",
                objectFit: "cover",
                borderRadius: "32px",
                boxShadow: "0 40px 80px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        </div>
      </section>

      {/* YOGA THAT BEGINS WITH REGULATION */}
      <section style={{ padding: "80px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "36px",
              marginBottom: "20px",
              fontWeight: "700",
              color: "#059669"
            }}
          >
            Yoga That Begins with Regulation
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "#4b5563",
              maxWidth: "800px",
              margin: "0 auto 40px",
              lineHeight: "1.6"
            }}
          >
            Modern women often follow routines that push the body without addressing internal imbalance.
            Chronic stress, hormonal fluctuations, irregular lifestyle rhythms, and nervous system overload are
            common root causes behind weight challenges, PCOD symptoms, fertility concerns, and postnatal fatigue.
          </p>
          <p
            style={{
              fontSize: "18px",
              color: "#4b5563",
              maxWidth: "800px",
              margin: "0 auto 40px",
              lineHeight: "1.6"
            }}
          >
            At Yogasahasra, we believe that regulation comes before results. When the nervous system settles
            and the body feels supported, healing begins naturally. Our approach to yoga focuses on calming,
            stabilizing, and preparing the body before strengthening it.
          </p>
          <button
            style={{
              background: "#059669",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 15px 30px rgba(5,150,105,0.25)",
            }}
          >
            Discover the Regulate & Restore Approach
          </button>
        </div>
      </section>

      {/* THE REGULATE & RESTORE METHOD */}
      <section style={{ padding: "80px 20px", background: "#f9fafb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2
              style={{
                fontSize: "36px",
                marginBottom: "20px",
                fontWeight: "700",
              }}
            >
              The Regulate & Restore Method
            </h2>
            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                maxWidth: "800px",
                margin: "0 auto",
                lineHeight: "1.6"
              }}
            >
              Yogasahasra's signature framework for women's health and long-term wellbeing.
              This method is built on the understanding that sustainable weight management, hormonal balance,
              and reproductive health require consistency, awareness, and internal safety — not force or exhaustion.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "32px",
            }}
          >
            <div
              style={{
                padding: "30px",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Regulate the Nervous System
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Calm chronic stress and create internal safety for healing to begin naturally.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Support Hormonal Communication
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Improve hormonal balance and metabolic efficiency through mindful practice.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Restore Strength & Mobility
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Build sustainable strength and mobility with awareness and safety.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Create Daily Rhythm & Awareness
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Establish consistent practices that support long-term wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS YOGASAHASRA FOR */}
      <section style={{ padding: "100px 20px", background: "#ffffff" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "36px",
                marginBottom: "24px",
                fontWeight: "700",
              }}
            >
              Who Is Yogasahasra For?
            </h2>
            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                marginBottom: "24px",
                lineHeight: "1.6"
              }}
            >
              Yogasahasra is created for women who are seeking a calm, safe, and structured yoga practice that
              respects the body's changing needs.
            </p>
            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                marginBottom: "32px",
                lineHeight: "1.6"
              }}
            >
              This approach is especially supportive for women looking for weight loss through yoga, managing
              PCOD or PCOS, preparing for pregnancy, seeking prenatal yoga guidance, recovering after childbirth,
              or experiencing stress, anxiety, and nervous system fatigue.
            </p>
            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                marginBottom: "32px",
                lineHeight: "1.6"
              }}
            >
              If you see yourself here, Yogasahasra offers a supportive space to begin.
            </p>
            <button
              style={{
                background: "#059669",
                color: "#fff",
                padding: "16px 36px",
                borderRadius: "999px",
                fontSize: "16px",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 15px 30px rgba(5,150,105,0.25)",
              }}
            >
              See How Yogasahasra Can Support You
            </button>
          </div>
          <div>
            <img
              src="yoga.png"
              alt="Women practicing yoga"
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                borderRadius: "24px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
            />
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section style={{ padding: "80px 20px", background: "#f9fafb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2
              style={{
                fontSize: "36px",
                marginBottom: "20px",
                fontWeight: "700",
              }}
            >
              Programs Guided by the Regulate & Restore Method
            </h2>
            <p
              style={{
                fontSize: "18px",
                color: "#4b5563",
                maxWidth: "800px",
                margin: "0 auto",
                lineHeight: "1.6"
              }}
            >
              All Yogasahasra programs are rooted in the same core method and adapted thoughtfully to support
              different phases of a woman's life.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
            }}
          >
            {coursesData.map((course) => (
              <div
                key={course.id}
                style={{
                  padding: "30px",
                  borderRadius: "16px",
                  background: "#ffffff",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "20px",
                  }}
                />
                <h3
                  style={{
                    fontSize: "20px",
                    marginBottom: "12px",
                    fontWeight: "600",
                  }}
                >
                  {course.title}
                </h3>
                <p
                  style={{
                    color: "#6b7280",
                    marginBottom: "20px",
                    lineHeight: "1.6"
                  }}
                >
                  {course.description}
                </p>
                <button
                  style={{
                    background: "#059669",
                    color: "#fff",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#047857")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#059669")}
                >
                  Explore This Program
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE YOGASAHASRA WAY */}
      <section style={{ padding: "100px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "36px",
              marginBottom: "24px",
              fontWeight: "700",
            }}
          >
            The Yogasahasra Way
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "#4b5563",
              maxWidth: "800px",
              margin: "0 auto 32px",
              lineHeight: "1.6"
            }}
          >
            Yogasahasra is not about chasing quick results. It is about building a steady, respectful relationship
            with the body.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "32px",
              marginTop: "60px"
            }}
          >
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Calm, Structured Sessions
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Live sessions that support safety, awareness, and personal guidance.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Consistency Over Intensity
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Building sustainable habits through regular, mindful practice.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Safety & Awareness First
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Respecting the body's needs with modifications and care.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
                textAlign: "center"
              }}
            >
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#059669" }}>
                Supportive Learning Environment
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                A caring community where women feel regulated and confident.
              </p>
            </div>
          </div>
          <button
            style={{
              background: "#059669",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 15px 30px rgba(5,150,105,0.25)",
              marginTop: "40px"
            }}
          >
            Experience the Yogasahasra Way
          </button>
        </div>
      </section>

      {/* WHY REGULATION CHANGES EVERYTHING */}
      <section style={{ padding: "100px 20px", background: "#f9fafb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "36px",
              marginBottom: "24px",
              fontWeight: "700",
              color: "#059669"
            }}
          >
            Why Regulation Changes Everything
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "#4b5563",
              maxWidth: "800px",
              margin: "0 auto 32px",
              lineHeight: "1.6"
            }}
          >
            Many women continue to struggle with weight, hormonal imbalance, fertility challenges, or
            postnatal exhaustion despite regular exercise or yoga practice. Often, the missing link is nervous
            system balance.
          </p>
          <p
            style={{
              fontSize: "18px",
              color: "#4b5563",
              maxWidth: "800px",
              margin: "0 auto 32px",
              lineHeight: "1.6"
            }}
          >
            When the body shifts out of chronic stress and into regulation, hormonal communication improves,
            metabolism functions more efficiently, and healing becomes sustainable. The Regulate & Restore
            Method places regulation at the center of transformation.
          </p>
          <button
            style={{
              background: "#059669",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 15px 30px rgba(5,150,105,0.25)",
            }}
          >
            Begin with Regulation
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "100px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "36px",
              marginBottom: "60px",
              fontWeight: "700",
            }}
          >
            Frequently Asked Questions
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "32px",
            }}
          >
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px", color: "#059669" }}>
                Are Yogasahasra programs suitable for beginners?
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Yes. All sessions are guided with clarity and appropriate modifications.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px", color: "#059669" }}>
                Are the sessions conducted live?
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Yes. Programs are conducted live to support safety, awareness, and guidance.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px", color: "#059669" }}>
                Can I join from anywhere?
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                Yes. Yogasahasra programs are accessible online from anywhere.
              </p>
            </div>
            <div
              style={{
                padding: "30px",
                background: "#f9fafb",
                borderRadius: "16px",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px", color: "#059669" }}>
                Is Yogasahasra only for women with health concerns?
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                No. The Regulate & Restore Method supports overall balance, regulation, and wellbeing for all women.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "100px 20px",
          background:
            "linear-gradient(135deg, #059669, #0d9488)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#ffffff",
            fontSize: "40px",
            maxWidth: "700px",
            margin: "0 auto 30px",
          }}
        >
          Begin Your Journey with Yogasahasra
        </h2>
        <p
          style={{
            color: "#ffffff",
            fontSize: "18px",
            maxWidth: "600px",
            margin: "0 auto 40px",
            opacity: 0.9
          }}
        >
          Yogasahasra offers a grounded yoga approach for women who want sustainable wellbeing without
          overwhelm or pressure. Whether you are navigating weight changes, hormonal imbalance,
          pregnancy, or recovery, the Regulate & Restore Method provides a supportive and structured path forward.
        </p>
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            style={{
              background: "#ffffff",
              color: "#059669",
              padding: "18px 48px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
            }}
          >
            Explore the Regulate & Restore Method
          </button>
          <button
            style={{
              background: "transparent",
              color: "#ffffff",
              padding: "18px 48px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: "700",
              border: "2px solid #ffffff",
              cursor: "pointer",
            }}
          >
            Contact Yogasahasra
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
