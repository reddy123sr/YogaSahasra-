import { useState, useEffect, useRef } from "react";
import { Menu, X, User, LogOut, ChevronDown, Sparkles, LogIn, UserPlus, Mail, Lock } from "lucide-react";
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
        color: "rgba(61, 122, 122, 0.867)",
        fontWeight: 400,
        //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",

        fontFamily:"Hedvig Letters Serif, Hedvig Letters Serif Placeholder, serif",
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
    { name: "Blog", to: "/blog" },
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
          //fontFamily:"Hedvig Letters Serif, Hedvig Letters Serif Placeholder, serif",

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
                  fontWeight: 500,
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
                    padding: "10px 22px",
                    borderRadius: "999px",
                    background: "var(--primary)",
                    border: "none",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "14px",
                    boxShadow: "0 4px 12px rgba(61, 122, 122, 0.2)"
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
                      top: "116%",
                      right: 0,
                      width: "220px",
                      background: "#fff",
                      borderRadius: "16px",
                      boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
                      overflow: "hidden",
                      border: "1px solid rgba(0,0,0,0.05)"
                    }}
                  >
                    <div style={{ padding: "16px 20px", fontSize: "13px", color: "#6b7280", borderBottom: "1px solid #f3f4f6" }}>
                      {userProfile?.email || user.email}
                    </div>
                    <button
                      onClick={handleLogout}
                      style={{
                        width: "100%",
                        padding: "14px 20px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#ef4444",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontWeight: 600,
                        fontSize: "14px",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={(e) => e.target.style.background = "#fef2f2"}
                      onMouseLeave={(e) => e.target.style.background = "none"}
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {!user && (
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <button
                  onClick={openLoginModal}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "999px",
                    background: "transparent",
                    border: "2px solid var(--primary)",
                    color: "var(--primary)",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "14px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "var(--primary)";
                    e.target.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "transparent";
                    e.target.style.color = "var(--primary)";
                  }}
                >
                  <LogIn size={16} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
                  Login
                </button>
                <button
                  onClick={() => navigate('/webinar-natural-fertility')}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "999px",
                    background: "#A16207",
                    border: "none",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "14px",
                    boxShadow: "0 4px 12px rgba(161, 98, 7, 0.2)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#854d0e";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#A16207";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Sparkles size={16} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
                  Join our Webinar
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

            <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                onClick={() => {
                  navigate('/webinar-natural-fertility');
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  background: "#A16207",
                  border: "none",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px"
                }}
              >
                <Sparkles size={18} />
                Join our Masterclass
              </button>

              {!user && (
                <button
                  onClick={() => {
                    openLoginModal();
                    setOpen(false);
                  }}
                  style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: "12px",
                    background: "#f3f4f6",
                    border: "none",
                    color: "var(--primary)",
                    fontWeight: 700,
                    fontSize: "15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px"
                  }}
                >
                  <LogIn size={18} />
                  Login
                </button>
              )}
            </div>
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
            background: "rgba(0,0,0,0.4)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(4px)"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "460px",
              width: "100%",
              backgroundColor: "#ffffff",
              borderRadius: "32px",
              boxShadow: "0 25px 70px rgba(0, 0, 0, 0.15)",
              padding: "50px",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  background: "rgba(61, 122, 122, 0.05)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                }}
              >
                <LogIn size={28} color="var(--primary)" />
              </div>
              <h2
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "32px",
                  fontWeight: "800",
                  color: "var(--primary)",
                }}
              >
                Welcome Back
              </h2>
              <p style={{ margin: "0", fontSize: "16px", color: "var(--text-light)", fontWeight: "300" }}>
                Continue your wellness journey with us
              </p>
            </div>

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {loginError && (
                <div
                  style={{
                    backgroundColor: "#fff4f4",
                    border: "1px solid rgba(220, 38, 38, 0.1)",
                    color: "#dc2626",
                    padding: "16px",
                    borderRadius: "16px",
                    fontSize: "14px",
                    textAlign: "center",
                    fontWeight: "500"
                  }}
                >
                  {loginError}
                </div>
              )}

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "var(--text-dark)",
                    marginBottom: "10px",
                    letterSpacing: "0.5px"
                  }}
                >
                  EMAIL ADDRESS
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="var(--text-light)" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "16px 20px 16px 50px",
                      border: "1.5px solid #f0f0f5",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      background: "#fafafc",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.background = '#fff';
                      e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f0f0f5';
                      e.target.style.background = '#fafafc';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "var(--text-dark)",
                    marginBottom: "10px",
                    letterSpacing: "0.5px"
                  }}
                >
                  PASSWORD
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="var(--text-light)" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "16px 20px 16px 50px",
                      border: "1.5px solid #f0f0f5",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      background: "#fafafc",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.background = '#fff';
                      e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f0f0f5';
                      e.target.style.background = '#fafafc';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: loginLoading ? "#e5e7eb" : "var(--primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50px",
                  fontWeight: "700",
                  fontSize: "16px",
                  cursor: loginLoading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: loginLoading ? "none" : "0 10px 25px rgba(61, 122, 122, 0.15)",
                  marginTop: "10px"
                }}
                onMouseEnter={(e) => {
                  if (!loginLoading) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.background = 'var(--primary-dark)';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(61, 122, 122, 0.25)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loginLoading) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = 'var(--primary)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(61, 122, 122, 0.15)';
                  }
                }}
              >
                {loginLoading ? "Logging in..." : "Login"}
              </button>

              <p style={{ marginTop: "12px", textAlign: "center", fontSize: "15px", color: "var(--text-light)", fontWeight: "300" }}>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={openSignupModal}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#A16207",
                    fontWeight: "700",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#854d0e'}
                  onMouseLeave={(e) => e.target.style.color = '#A16207'}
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
            background: "rgba(0,0,0,0.4)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(4px)"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "460px",
              width: "100%",
              backgroundColor: "#ffffff",
              borderRadius: "32px",
              boxShadow: "0 25px 70px rgba(0, 0, 0, 0.15)",
              padding: "50px",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  background: "rgba(61, 122, 122, 0.05)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                }}
              >
                <UserPlus size={28} color="var(--primary)" />
              </div>
              <h2
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "32px",
                  fontWeight: "800",
                  color: "var(--primary)",
                }}
              >
                Begin Your Journey
              </h2>
              <p style={{ margin: "0", fontSize: "16px", color: "var(--text-light)", fontWeight: "300" }}>
                Join our yoga community and discover inner peace
              </p>
            </div>

            <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {signupError && (
                <div
                  style={{
                    backgroundColor: "#fff4f4",
                    border: "1px solid rgba(220, 38, 38, 0.1)",
                    color: "#dc2626",
                    padding: "16px",
                    borderRadius: "16px",
                    fontSize: "14px",
                    textAlign: "center",
                    fontWeight: "500"
                  }}
                >
                  {signupError}
                </div>
              )}

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "var(--text-dark)",
                    marginBottom: "8px",
                    letterSpacing: "0.5px"
                  }}
                >
                  EMAIL ADDRESS
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="var(--text-light)" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "14px 20px 14px 50px",
                      border: "1.5px solid #f0f0f5",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      background: "#fafafc",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.background = '#fff';
                      e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f0f0f5';
                      e.target.style.background = '#fafafc';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "var(--text-dark)",
                    marginBottom: "8px",
                    letterSpacing: "0.5px"
                  }}
                >
                  PASSWORD
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="var(--text-light)" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "14px 20px 14px 50px",
                      border: "1.5px solid #f0f0f5",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      background: "#fafafc",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.background = '#fff';
                      e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f0f0f5';
                      e.target.style.background = '#fafafc';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "var(--text-dark)",
                    marginBottom: "8px",
                    letterSpacing: "0.5px"
                  }}
                >
                  CONFIRM PASSWORD
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="var(--text-light)" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={signupData.confirmPassword}
                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "14px 20px 14px 50px",
                      border: "1.5px solid #f0f0f5",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      background: "#fafafc",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.background = '#fff';
                      e.target.style.boxShadow = '0 0 0 4px rgba(61, 122, 122, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f0f0f5';
                      e.target.style.background = '#fafafc';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={signupLoading}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: signupLoading ? "#e5e7eb" : "#A16207",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50px",
                  fontWeight: "700",
                  fontSize: "16px",
                  cursor: signupLoading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: signupLoading ? "none" : "0 10px 25px rgba(161, 98, 7, 0.15)",
                  marginTop: "10px"
                }}
                onMouseEnter={(e) => {
                  if (!signupLoading) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.background = '#854d0e';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(133, 77, 14, 0.25)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!signupLoading) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = '#A16207';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(161, 98, 7, 0.15)';
                  }
                }}
              >
                {signupLoading ? "Creating account..." : "Sign Up"}
              </button>

              <p style={{ marginTop: "12px", textAlign: "center", fontSize: "15px", color: "var(--text-light)", fontWeight: "300" }}>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={openLoginModal}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--primary)",
                    fontWeight: "700",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--primary-dark)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--primary)'}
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
