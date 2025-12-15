import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AIDataSolutions from './pages/AIDataSolutions'
import SmartSystems from './pages/SmartSystems'
import WebSolutions from './pages/WebSolutions'
import AboutUs from './pages/AboutUs'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-navy-900 text-white">
        <Header />
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ai-solutions" element={<AIDataSolutions />} />
            <Route path="/smart-systems" element={<SmartSystems />} />
            <Route path="/web-solutions" element={<WebSolutions />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
