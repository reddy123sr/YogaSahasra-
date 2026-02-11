import coursesData from "../data/coursesData";
import { Sparkles, Clock, Users, Star } from "lucide-react";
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
            <span style={{ color: "var(--primary)", fontSize: "14px", fontWeight: "700", letterSpacing: "1px" }}>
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
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "40px",
        }}>
          {coursesData.map((course, idx) => (
            <div
              key={course.id}
              style={{
                background: "#ffffff",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0,0,0,0.05)",
                border: "1px solid rgba(0,0,0,0.04)",
                transition: "all 0.4s ease",
                cursor: "pointer",
                display: "flex",
                alignItems: "stretch",
                minHeight: "300px",
                flexDirection: window.innerWidth < 768 ? "column-reverse" : "row"
              }}
              onClick={() => navigate(`/courses/${course.id}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 25px 60px rgba(61, 122, 122, 0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.05)";
              }}
            >
              {/* Content Left */}
              <div style={{ padding: "40px", flex: "1.5", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{
                  display: "inline-block",
                  background: "rgba(234, 179, 8, 0.1)",
                  color: "var(--accent-dark)",
                  padding: "6px 16px",
                  borderRadius: "50px",
                  fontSize: "12px",
                  fontWeight: "800",
                  marginBottom: "16px",
                  alignSelf: "start"
                }}>
                  PROGRAM {idx + 1}
                </div>

                <h3 style={{
                  fontSize: "26px",
                  marginBottom: "12px",
                  fontWeight: "700",
                  color: "var(--primary)",
                  lineHeight: "1.3"
                }}>
                  {course.title}
                </h3>

                <div style={{
                  display: "flex",
                  gap: "20px",
                  marginBottom: "20px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={16} color="var(--accent)" />
                    <span style={{ fontSize: "14px", color: "#6b7280", fontWeight: "500" }}>{course.duration}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Users size={16} color="var(--accent)" />
                    <span style={{ fontSize: "14px", color: "#6b7280", fontWeight: "500" }}>{course.language}</span>
                  </div>
                </div>

                <p style={{
                  color: "#4b5563",
                  marginBottom: "24px",
                  lineHeight: "1.7",
                  fontSize: "15px",
                  maxWidth: "600px",
                  fontWeight: "300"
                }}>
                  {course.description}
                </p>

                <button style={{
                  background: "var(--accent)",
                  color: "#fff",
                  padding: "12px 32px",
                  borderRadius: "50px",
                  fontSize: "14px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  width: "fit-content",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 15px rgba(234, 179, 8, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/courses/${course.id}`);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--accent-dark)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--accent)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Sparkles size={16} />
                  Explore Program
                </button>
              </div>

              {/* Image Right */}
              <div style={{ flex: "1", position: "relative", overflow: "hidden", minHeight: "250px" }}>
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
                  background: "linear-gradient(to right, #fff 0%, transparent 15%)"
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesScreen;