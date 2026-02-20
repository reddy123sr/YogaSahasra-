import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomeScreen from './screens/HomeScreen'
import CoursesScreen from './screens/CoursesScreen'
import CourseDetailScreen from './screens/CourseDetailScreen'
import FAQScreen from './screens/FAQScreen'
import ContactScreen from './screens/ContactScreen'
import BlogScreen from './screens/BlogScreen'
import RegulateRestoreMethodScreen from './screens/RegulateRestoreMethodScreen'
import NaturalFertilityWebinarScreen from './screens/NaturalFertilityWebinarScreen'

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          border: '4px solid rgba(61, 122, 122, 0.1)',
          borderTop: '4px solid var(--primary)',
          borderRadius: '50%',
          width: '3.5rem',
          height: '3.5rem',
          animation: 'spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite'
        }} />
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/method" element={<RegulateRestoreMethodScreen />} />
          <Route path="/blog" element={<BlogScreen />} />
          <Route path="/faq" element={<FAQScreen />} />
          <Route path="/contact" element={<ContactScreen />} />
          {/* <Route
            path="/courses"
            element={user ? <CoursesScreen /> : <Navigate to="/" />}
          /> */}
          <Route path="/courses" element={<CoursesScreen />} />
          <Route path="/courses/:id" element={<CourseDetailScreen />} />
          <Route path="/webinar-natural-fertility" element={<NaturalFertilityWebinarScreen />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}


export default App
