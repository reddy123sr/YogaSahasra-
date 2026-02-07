import coursesData from "../data/coursesData";
import { Sparkles, Clock, Users, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CoursesScreen = () => {
  const navigate = useNavigate();
  return (
    <div style={{ 
      fontFamily: "Inter, sans-serif", 
      color: "#1f2937", 
      padding: "120px 20px 80px",
      background: "linear-gradient(180deg, #faf8ff 0%, #ffffff 100%)",
      minHeight: "100vh"
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{
            display: "inline-block",
            background:"#fff",
            border:"2px solid rgba(61, 122, 122, 0.867)",
            //background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
            padding: "8px 24px",
            borderRadius: "50px",
            marginBottom: "24px"
          }}>
            <span style={{ color: "rgba(61, 122, 122, 0.867)", fontSize: "14px", fontWeight: "700", letterSpacing: "1px" }}>
              ✨ TRANSFORM YOUR LIFE
            </span>
          </div>
          
          <h1 style={{
            fontSize: "56px",
            fontWeight: "800",
            marginBottom: "24px",
            background:"rgba(61, 122, 122, 0.867)",
            //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "'Playfair Display', serif",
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
            margin: "16px auto 0"
          }}>
            At YogaSahasra, we honour every woman's journey — whether you're seeking personal transformation or a purposeful practice.
          </p>
        </div>

        {/* Programs Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}>
          {coursesData.map((course, idx) => (
            <div
              key={course.id}
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.05)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
                position: "relative"
              }}
              onClick={() => navigate(`/courses/${course.id}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 25px 60px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.08)";
              }}
            >
              {/* Image Section */}
              <div style={{ position: "relative", overflow: "hidden", height: "180px" }}>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
                {/* Gradient Overlay */}
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "50%",
                  background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)"
                }} />
                
                {/* Badge */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background:"rgba(61, 122, 122, 0.867)",
                  //background: ["linear-gradient(135deg, #667eea, #764ba2)", "linear-gradient(135deg, #f093fb, #f5576c)", "linear-gradient(135deg, #4facfe, #00f2fe)", "linear-gradient(135deg, #fa709a, #fee140)"][idx % 4],
                  padding: "8px 20px",
                  borderRadius: "50px",
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#fff",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                }}>
                  Program {idx + 1}
                </div>
              </div>

              {/* Content Section */}
              <div style={{ padding: "24px" }}>
                <h3 style={{
                  fontSize: "20px",
                  marginBottom: "12px",
                  fontWeight: "700",
                  color: "#1F2937",
                  lineHeight: "1.4"
                }}>
                  {course.title}
                </h3>

                {/* Meta Info */}
                <div style={{
                  display: "flex",
                  gap: "16px",
                  marginBottom: "20px",
                  flexWrap: "wrap"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={16} color="#8B5CF6" />
                    <span style={{ fontSize: "13px", color: "#6b7280", fontWeight: "500" }}>
                      {course.duration}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Users size={16} color="#EC4899" />
                    <span style={{ fontSize: "13px", color: "#6b7280", fontWeight: "500" }}>
                      {course.language}
                    </span>
                  </div>
                </div>

                <p style={{
                  color: "#6b7280",
                  marginBottom: "20px",
                  lineHeight: "1.6",
                  fontSize: "14px"
                }}>
                  {course.description}
                </p>

                {/* Instructor */}
                {/* <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(0,0,0,0.08)",
                  marginBottom: "24px"
                }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: "16px"
                  }}>
                    Y
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: "#374151" }}>
                      {course.instructor}
                    </div>
                    <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                      Expert Instructor
                    </div>
                  </div>
                </div> */}

                {/* CTA Button */}
                <button style={{
                  background:"rgba(61, 122, 122, 0.867)",
                  //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  padding: "14px 28px",
                  borderRadius: "50px",
                  fontSize: "14px",
                  fontWeight: "700",
                  border: "none",
                  cursor: "pointer",
                  width: "100%",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 20px rgba(102,126,234,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/courses/${course.id}`);
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(102,126,234,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(102,126,234,0.3)";
                }}
                >
                  <Sparkles size={18} />
                  Explore Program
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesScreen;