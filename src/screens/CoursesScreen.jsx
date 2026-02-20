import coursesData from "../data/coursesData";
import { Sparkles, Clock, Users, Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CoursesScreen = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      color: "#1f2937",
      padding: "120px 20px 80px",
      background: "#ffffff",
      minHeight: "100vh"
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{
            display: "inline-block",
            background: "#fff",
            border: "2px solid var(--primary)",
            padding: "8px 24px",
            borderRadius: "50px",
            marginBottom: "24px"
          }}>
            <span style={{fontFamily:"Plus Jakarta Sans,Plus Jakarta Sans Placeholder,sans-serif",
              color: "var(--primary)", fontSize: "14px", fontWeight: "700", letterSpacing: "1px" }}>
              ✨ TRANSFORM YOUR LIFE
            </span>
          </div>

          <h1 style={{
            fontSize: "56px",
            fontWeight: "800",
            marginBottom: "24px",
            color: "var(--primary)",
            lineHeight: "1.2"
          }}>
            Our Yoga Programs
          </h1>

          <p style={{
            color: "#6b7280",
            marginBottom: "20px",
            fontSize: "20px",
            lineHeight: "1.8",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            We Awaken the Shakti Within You
          </p>
          <p style={{
            color: "#4b5563",
            fontSize: "17px",
            lineHeight: "1.7",
            maxWidth: "720px",
            margin: "16px auto 0",
            fontWeight: "300"
          }}>
            At YogaSahasra, we honour every woman's journey — whether you're seeking personal transformation or a purposeful practice.
          </p>
        </div>

        {/* Programs Grid */}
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
                alignItems: "stretch",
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

                <div style={{
                  display: "flex",
                  gap: "20px",
                  marginBottom: "15px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={16} color="var(--accent)" />
                    <span style={{ fontSize: "14px", color: "#6b7280", fontWeight: "300" }}>{course.duration}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Users size={16} color="var(--accent)" />
                    <span style={{ fontSize: "14px", color: "#6b7280", fontWeight: "300" }}>{course.language}</span>
                  </div>
                </div>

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

                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--accent-dark)", fontWeight: "700" }}>
                  <span>Learn More about this Program</span>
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
              height: auto !important;
            }
            .program-image-container, .program-content {
              width: 100% !important;
            }
            .program-image-container {
              height: 250px;
            }
            .program-content {
              padding: 40px 30px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default CoursesScreen;