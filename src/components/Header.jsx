import { useState, useEffect, useRef } from "react";
import { Menu, X, User, LogOut, ChevronDown, Sparkles, LogIn, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebaseCongfig';

const Logo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <div
      style={{
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        background: "rgba(61, 122, 122, 0.867)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 20px rgba(102,126,234,0.4)",
      }}
    >
      <Sparkles size={22} color="#fff" />
    </div>
    <span
      style={{
        fontSize: "24px",
        color:"rgba(61, 122, 122, 0.867)",
        fontWeight: 800,
        //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        
        fontFamily: "'Playfair Display', serif",
      }}
    >
      YogaSahasra
    </span>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ email: '', password: '', confirmPassword: '' });
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const { user, userProfile, logout } = useAuth();
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/method" },

    { name: "Programs", to: "/courses" },
    { name: "Workshop", to: "/" },
    { name: "Blog", to: "/" },
    { name: "FAQ", to: "/faq" },
    { name: "Contact", to: "/contact" },
  ];

  const handleLogout = async () => {
    await logout();
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      await signInWithEmailAndPassword(auth, loginData.email, loginData.password);
      setShowLoginModal(false);
      setLoginData({ email: '', password: '' });
      navigate('/courses');
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupLoading(true);

    if (signupData.password !== signupData.confirmPassword) {
      setSignupError('Passwords do not match');
      setSignupLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, signupData.email, signupData.password);
      const newUser = userCredential.user;

      await setDoc(doc(db, 'users', newUser.uid), {
        email: signupData.email,
        createdAt: new Date(),
        uid: newUser.uid
      });

      setShowSignupModal(false);
      setSignupData({ email: '', password: '', confirmPassword: '' });
      navigate('/courses');
    } catch (error) {
      setSignupError(error.message);
    } finally {
      setSignupLoading(false);
    }
  };

  const openLoginModal = () => {
    setShowLoginModal(true);
    setShowSignupModal(false);
    setLoginError('');
  };

  const openSignupModal = () => {
    setShowSignupModal(true);
    setShowLoginModal(false);
    setSignupError('');
  };

  return (
    <>
      {/* HEADER */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          background: scrolled
            ? "rgba(255,255,255,0.95)"
            : "rgba(255,255,255,1)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled
            ? "0 6px 20px rgba(0,0,0,0.12)"
            : "none",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "16px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }}>
            <Logo />
          </Link>

          {/* DESKTOP NAV */}
          <nav style={{ display: "flex", gap: "36px", alignItems: "center" }}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#374151",
                  textDecoration: "none",
                }}
              >
                {link.name}
              </Link>
            ))}

            {user && (
              <div ref={dropdownRef} style={{ position: "relative" }}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 18px",
                    borderRadius: "999px",
                    background:
                      "rgba(61, 122, 122, 0.867)",
                    border: "none",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  <User size={16} />
                  Account
                  <ChevronDown size={14} />
                </button>

                {dropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "110%",
                      right: 0,
                      width: "220px",
                      background: "#fff",
                      borderRadius: "16px",
                      boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ padding: "14px 18px", fontSize: "13px" }}>
                      {userProfile?.email || user.email}
                    </div>
                    <button
                      onClick={handleLogout}
                      style={{
                        width: "100%",
                        padding: "14px 18px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#ef4444",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontWeight: 600,
                      }}
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {!user && (
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <button
                  onClick={openLoginModal}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "999px",
                    background: "transparent",
                    border: "2px solid rgba(61, 122, 122, 0.867)",
                    color:"rgba(61, 122, 122, 0.867)",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "14px",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(61, 122, 122, 0.867)";
                    e.target.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "transparent";
                    e.target.style.color = "rgba(61, 122, 122, 0.867)";
                  }}
                >
                  <LogIn size={16} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle"}} />
                  Login
                </button>
                <button
                  onClick={openSignupModal}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "999px",
                    background: "rgba(61, 122, 122, 0.867)",
                    border: "none",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  <UserPlus size={16} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
                  Sign Up
                </button>
              </div>
            )}
          </nav>

          {/* MOBILE BUTTON */}
          <button
            className="mobile-btn"
            onClick={() => setOpen(true)}
            style={{
              display: "none",
              background:
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              border: "none",
              borderRadius: "12px",
              padding: "8px",
            }}
          >
            <Menu size={24} color="#fff" />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 2000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              margin: "80px auto",
              padding: "30px",
              borderRadius: "20px",
              maxWidth: "380px",
            }}
          >
            <button onClick={() => setOpen(false)}>
              <X />
            </button>

            {navLinks.map((l) => (
              <Link
                key={l.name}
                to={l.to}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  padding: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                  color: "#374151",
                }}
              >
                {l.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* OFFSET FOR FIXED HEADER */}
      <div style={{ height: "90px" }} />

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div
          onClick={() => setShowLoginModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "28rem",
              width: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              borderRadius: "1rem",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
              padding: "2.5rem",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div
                style={{
                  width: "4rem",
                  height: "4rem",
                  background: "linear-gradient(135deg, rgb(61, 122, 122) 0%, rgba(61, 122, 122, 0.867) 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1rem",
                  boxShadow: "0 10px 15px -3px rgba(102, 126, 234, 0.3)",
                }}
              >
                <LogIn size={24} color="#fff" />
              </div>
              <h2
                style={{
                  margin: "0 0 0.5rem 0",
                  fontSize: "1.875rem",
                  fontWeight: "700",
                  color: "#1f2937",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Welcome Back
              </h2>
              <p style={{ margin: "0", fontSize: "0.875rem", color: "#6b7280" }}>
                Continue your wellness journey with us
              </p>
            </div>

            <form onSubmit={handleLogin}>
              {loginError && (
                <div
                  style={{
                    backgroundColor: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#dc2626",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    marginBottom: "1.5rem",
                    fontSize: "0.875rem",
                    textAlign: "center",
                  }}
                >
                  {loginError}
                </div>
              )}

              <div style={{ marginBottom: "1.25rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "2rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                style={{
                  width: "100%",
                  padding: "0.875rem",
                  //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "0.5rem",
                  fontWeight: "600",
                  fontSize: "0.9375rem",
                  cursor: loginLoading ? "not-allowed" : "pointer",
                  opacity: loginLoading ? 0.6 : 1,
                }}
              >
                {loginLoading ? "Logging in..." : "Login"}
              </button>

              <p style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.875rem", color: "#6b7280" }}>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={openSignupModal}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgb(61, 122, 122)",
                    fontWeight: "600",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Sign up
                </button>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* SIGNUP MODAL */}
      {showSignupModal && (
        <div
          onClick={() => setShowSignupModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "28rem",
              width: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              borderRadius: "1rem",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
              padding: "2.5rem",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div
                style={{
                  width: "4rem",
                  height: "4rem",
                  background: "linear-gradient(135deg, rgb(61, 122, 122) 0%, rgba(61, 122, 122, 0.867) 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1rem",
                  boxShadow: "0 10px 15px -3px rgba(102, 126, 234, 0.3)",
                }}
              >
                <UserPlus size={24} color="#fff" />
              </div>
              <h2
                style={{
                  margin: "0 0 0.5rem 0",
                  fontSize: "1.875rem",
                  fontWeight: "700",
                  color: "#1f2937",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Begin Your Journey
              </h2>
              <p style={{ margin: "0", fontSize: "0.875rem", color: "#6b7280" }}>
                Join our yoga community and discover inner peace
              </p>
            </div>

            <form onSubmit={handleSignup}>
              {signupError && (
                <div
                  style={{
                    backgroundColor: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#dc2626",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    marginBottom: "1.5rem",
                    fontSize: "0.875rem",
                    textAlign: "center",
                  }}
                >
                  {signupError}
                </div>
              )}

              <div style={{ marginBottom: "1.25rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "2rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "0.5rem",
                  }}
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={signupLoading}
                style={{
                  width: "100%",
                  padding: "0.875rem",
                  //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "0.5rem",
                  fontWeight: "600",
                  fontSize: "0.9375rem",
                  cursor: signupLoading ? "not-allowed" : "pointer",
                  opacity: signupLoading ? 0.6 : 1,
                }}
              >
                {signupLoading ? "Creating account..." : "Sign Up"}
              </button>

              <p style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.875rem", color: "#6b7280" }}>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={openLoginModal}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgb(61, 122, 122)",
                    fontWeight: "600",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Login
                </button>
              </p>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          nav {
            display: none;
          }
          .mobile-btn {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
