import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--primary)",
        color: "#ffffff",
        padding: "80px 20px 30px",
        marginTop: "auto",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Elements */}
      <div
        style={{
          position: "absolute",
          top: "-50px",
          right: "-50px",
          width: "300px",
          height: "300px",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* MAIN GRID */}
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "50px",
            marginBottom: "60px",
          }}
        >
          {/* BRAND */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(255,255,255,0.3)",

                }}
              >
                <Sparkles size={24} color="#fff" />
              </div>
              <span
                style={{
                  fontFamily:"Hedvig Letters Serif, sans-serif",
                  fontSize: "28px",
                  fontWeight: "400",
                  letterSpacing:"1px"
                }}
              >
                YogaSahasra
              </span>
            </div>

            <p
              style={{
                color: "rgba(255,255,255,0.9)",
                lineHeight: "1.8",
                marginBottom: "24px",
                fontSize: "15px",
                fontWeight: "300"
              }}
            >
              Embark on your wellness journey with yoga programs and holistic
              practices designed for women.
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
                >
                  <Icon size={20} color="#fff" />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "24px",
                color: "#fff"
              }}
            >
              Quick Links
            </h3>
            {[
              { name: "Home", to: "/" },
              { name: "Programs", to: "/courses" },
              { name: "FAQ", to: "/faq" },
              { name: "Contact", to: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.to}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.85)",
                  marginBottom: "14px",
                  textDecoration: "none",
                  fontSize: "15px",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "#fff"}
                onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.85)"}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* PROGRAMS */}
          <div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "24px",
                color: "#fff"
              }}
            >
              Our Programs
            </h3>
            {[
              "Weight Loss & PCOD",
              "Preconception Yoga",
              "Prenatal Care",
              "Postnatal Recovery",
            ].map((program) => (
              <div
                key={program}
                style={{
                  color: "rgba(255,255,255,0.85)",
                  marginBottom: "14px",
                  fontSize: "15px",
                  fontWeight: "400"
                }}
              >
                {program}
              </div>
            ))}
          </div>

          {/* CONTACT */}
          <div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "24px",
                color: "#fff"
              }}
            >
              Get In Touch
            </h3>

            {[
              { icon: Mail, text: "info@yogasahasra.com" },
              { icon: Phone, text: "+1 (555) 123-YOGA" },
              { icon: MapPin, text: "Serenity Lane, Wellness City" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <item.icon size={18} color="#fff" />
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.9)" }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          style={{
            paddingTop: "40px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            fontSize: "14px",
            color: "rgba(255,255,255,0.7)"
          }}
        >
          <div>
            Made with <Heart size={14} fill="var(--accent)" style={{ color: "var(--accent)" }} /> by YogaSahasra ©{" "}
            {new Date().getFullYear()}
          </div>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {["Privacy Policy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* RESPONSIVE */}
      <style>{`
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
