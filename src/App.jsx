import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/ScrollToTop'
import ScrollToTopButton from './components/ScrollToTopButton'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh',
        fontFamily: 'sans-serif',
        background: '#0f172a'
      }}>
        <Navbar />
        <main style={{ flex: '1', width: '100%', display: 'flex', flexDirection: 'column' }}>
          <AppRoutes />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  )
}

export default App

