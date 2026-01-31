import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomeScreen from './screens/HomeScreen'
import CoursesScreen from './screens/CoursesScreen'
import LoginScreen from './screens/LoginScreen'
import SignupScreen from './screens/SignupScreen'
import FAQScreen from './screens/FAQScreen'
import ContactScreen from './screens/ContactScreen'

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #bae6fd 100%)'
      }}>
        <div style={{
          border: '4px solid #e5e7eb',
          borderTop: '4px solid #10b981',
          borderRadius: '50%',
          width: '3rem',
          height: '3rem',
          animation: 'spin 1s linear infinite'
        }}></div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {user && <Header />}
      <div style={{ flex: 1 }}>
        <Routes>
          <Route
            path="/login"
            element={user ? <Navigate to="/" /> : <LoginScreen />}
          />
          <Route
            path="/signup"
            element={user ? <Navigate to="/" /> : <SignupScreen />}
          />
          <Route
            path="/"
            element={user ? <HomeScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/courses"
            element={user ? <CoursesScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/faq"
            element={user ? <FAQScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/contact"
            element={user ? <ContactScreen /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
      {user && <Footer />}
    </div>
  );
}

export default App
