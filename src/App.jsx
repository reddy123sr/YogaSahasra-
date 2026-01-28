import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomeScreen from './screens/HomeScreen'
import CoursesScreen from './screens/CoursesScreen'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/courses" element={<CoursesScreen />} />
      </Routes>
    </Router>
  )
}

export default App
