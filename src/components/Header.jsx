import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <div
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #34d399, #059669)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 16px rgba(5,150,105,0.35)",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 12c1.5-3 5-5 9-5"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <span style={{ fontSize: "22px", fontWeight: 700, color: "#064e3b" }}>
      YogaSahasra
    </span>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", href: "#about" },
    { name: "Programs", to: "/courses" },
    { name: "The Method", href: "#method" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: "16px",
          left: 0,
          width: "100%",
          zIndex: 1000,
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(12px)",
              borderRadius: "20px",
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
            }}
          >
            <Link to="/" style={{ textDecoration: "none" }}>
              <Logo />
            </Link>

            {/* Desktop Nav */}
            <nav style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              <div style={{ display: "none" }} className="mobile-hide" />

              {navLinks.map((link) => (
                link.to ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#374151",
                      textDecoration: "none",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.color = "#059669")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.color = "#374151")
                    }
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#374151",
                      textDecoration: "none",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.color = "#059669")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.color = "#374151")
                    }
                  >
                    {link.name}
                  </a>
                )
              ))}

              <a
                href="#pricing"
                style={{
                  background: "linear-gradient(135deg,#10b981,#059669)",
                  color: "#fff",
                  padding: "10px 22px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0 10px 25px rgba(5,150,105,0.35)",
                }}
              >
                Join Now
              </a>
            </nav>

            {/* Mobile Button */}
            <button
              onClick={() => setOpen(true)}
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              className="mobile-btn"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            zIndex: 2000,
          }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              background: "#fff",
              margin: "100px 20px",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <Logo />
              <button
                onClick={() => setOpen(false)}
                style={{ background: "none", border: "none" }}
              >
                <X size={24} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {navLinks.map((link) => (
                link.to ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#374151",
                      textDecoration: "none",
                    }}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#374151",
                      textDecoration: "none",
                    }}
                  >
                    {link.name}
                  </a>
                )
              ))}

              <a
                href="#pricing"
                style={{
                  marginTop: "10px",
                  background: "#059669",
                  color: "#fff",
                  padding: "12px",
                  borderRadius: "12px",
                  textAlign: "center",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Join Now
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Simple Responsive Helpers */}
      <style>{`
        @media (max-width: 768px) {
          nav { display: none !important; }
          .mobile-btn { display: block !important; }
        }
      `}</style>
    </>
  );
};

export default Header;
