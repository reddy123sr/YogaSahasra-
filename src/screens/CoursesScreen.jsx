import coursesData from "../data/coursesData";

const CoursesScreen = () => {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: "#1f2937", padding: "20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1
          style={{
            textAlign: "center",
            fontSize: "48px",
            fontWeight: "800",
            marginBottom: "20px",
            color: "#059669",
          }}
        >
          Our Yoga Courses
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "60px",
            fontSize: "18px",
            lineHeight: "1.6",
          }}
        >
          We Awaken the Shakti Within You<br />
          At Bodhi School of Yoga, we honour every woman's journey — whether you're seeking personal transformation or a purposeful profession.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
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
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "20px",
                }}
              />
              <h3
                style={{
                  fontSize: "20px",
                  marginBottom: "10px",
                  fontWeight: "600",
                }}
              >
                {course.title}
              </h3>
              <p
                style={{
                  color: "#059669",
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                {course.duration} {course.language}
              </p>
              <p
                style={{
                  color: "#4b5563",
                  marginBottom: "20px",
                }}
              >
                By {course.instructor}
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
                View Program
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesScreen;