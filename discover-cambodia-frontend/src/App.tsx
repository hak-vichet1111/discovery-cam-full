import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import AttractionsPage from './pages/AttractionsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
// import ApiTest from './components/ApiTest'

function App() {
  return (
    <Router>
      <div className="min-h-screen gradient-bg">
        <Header />

        {/* API Connection Test - Remove in production */}
        {/* <div className="bg-gray-100 py-2">
          <div className="container-max">
            <ApiTest />
          </div>
        </div> */}

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/attractions" element={<AttractionsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
