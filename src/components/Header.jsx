import { useState, useEffect, useRef } from "react";
import { Menu, X, User, LogOut, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Logo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <img
      src="/image.png"
      alt="YogaSahasra Logo"
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        boxShadow: "0 6px 16px rgba(5,150,105,0.35)",
      }}
    />
    <span style={{ fontSize: "22px", fontWeight: 700, color: "#064e3b" }}>
      YogaSahasra
    </span>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, userProfile, logout } = useAuth();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", href: "#about" },
    { name: "Programs", to: "/courses" },
    { name: "Workshop", href: "#method" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact Us", href: "#contact" },
  ];

  const handleLogout = async () => {
    await logout();
  };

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

              {/* User Menu */}
              {user ? (
                <div style={{ position: "relative" }} ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "8px",
                      borderRadius: "8px",
                      transition: "background-color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#f3f4f6")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "transparent")
                    }
                  >
                    <User size={20} color="#374151" />
                    <ChevronDown
                      size={16}
                      color="#374151"
                      style={{
                        transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        right: 0,
                        background: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                        minWidth: "180px",
                        zIndex: 1000,
                        marginTop: "8px",
                      }}
                    >
                      <div style={{ padding: "8px 0" }}>
                        <div
                          style={{
                            padding: "12px 16px",
                            borderBottom: "1px solid #f3f4f6",
                            fontSize: "14px",
                            color: "#6b7280",
                            fontWeight: 500,
                          }}
                        >
                          {userProfile?.email || user.email}
                        </div>
                        <button
                          onClick={() => {
                            // Profile action - could navigate to profile page
                            setDropdownOpen(false);
                          }}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: 500,
                            color: "#374151",
                            textAlign: "left",
                            transition: "background-color 0.3s",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor = "#f9fafb")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor = "transparent")
                          }
                        >
                          <User size={16} />
                          Profile
                        </button>
                        <button
                          onClick={() => {
                            handleLogout();
                            setDropdownOpen(false);
                          }}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: 500,
                            color: "#ef4444",
                            textAlign: "left",
                            transition: "background-color 0.3s",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor = "#fef2f2")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor = "transparent")
                          }
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  style={{
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: '#fff',
                    padding: '10px 22px',
                    borderRadius: '999px',
                    fontSize: '14px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.35)',
                    transition: 'all 0.3s ease',
                    transform: 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 12px 30px rgba(16, 185, 129, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.35)';
                  }}
                >
                  🌱 Sign In
                </Link>
              )}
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

              {/* Mobile User Menu */}
              {user ? (
                <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "16px", marginTop: "10px", position: "relative" }} ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "12px",
                      borderRadius: "12px",
                      transition: "background-color 0.3s",
                      marginBottom: dropdownOpen ? "12px" : "0",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#f9fafb")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "transparent")
                    }
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <User size={16} color="#374151" />
                      <span style={{ fontSize: "16px", fontWeight: 600, color: "#374151" }}>
                        {userProfile?.email || user.email}
                      </span>
                    </div>
                    <ChevronDown
                      size={16}
                      color="#374151"
                      style={{
                        transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </button>

                  {dropdownOpen && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <button
                        onClick={() => {
                          // Profile action - could navigate to profile page
                          setDropdownOpen(false);
                          setOpen(false);
                        }}
                        style={{
                          width: "100%",
                          background: "#f9fafb",
                          color: "#374151",
                          padding: "12px",
                          borderRadius: "12px",
                          border: "1px solid #e5e7eb",
                          fontWeight: 600,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          transition: "all 0.3s ease",
                          transform: "translateY(0)"
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "translateY(-1px)";
                          e.target.style.backgroundColor = "#f3f4f6";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "translateY(0)";
                          e.target.style.backgroundColor = "#f9fafb";
                        }}
                      >
                        <User size={16} />
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          handleLogout();
                          setDropdownOpen(false);
                          setOpen(false);
                        }}
                        style={{
                          width: "100%",
                          background: "#ef4444",
                          color: "#fff",
                          padding: "12px",
                          borderRadius: "12px",
                          border: "none",
                          fontWeight: 700,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          transition: "all 0.3s ease",
                          transform: "translateY(0)"
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "translateY(-1px)";
                          e.target.style.backgroundColor = "#dc2626";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "translateY(0)";
                          e.target.style.backgroundColor = "#ef4444";
                        }}
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  style={{
                    marginTop: "10px",
                    background: "linear-gradient(135deg, #10b981, #059669)",
                    color: "#fff",
                    padding: "12px",
                    borderRadius: "12px",
                    textAlign: "center",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 10px 25px rgba(16, 185, 129, 0.35)",
                    transition: "all 0.3s ease",
                    transform: "translateY(0)"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-1px)";
                    e.target.style.boxShadow = "0 12px 30px rgba(16, 185, 129, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 10px 25px rgba(16, 185, 129, 0.35)";
                  }}
                >
                  🌱 Sign In
                </Link>
              )}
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
