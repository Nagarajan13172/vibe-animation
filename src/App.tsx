"use client"

import { useEffect, useState } from "react"
import { Route, BrowserRouter as Router, Routes, useLocation, useNavigate } from "react-router"
import { Navbar } from "./components/Navbar/Navbar"
import { AnimatedLoader } from "./components/Navbar/animated-loader"
import { ThemeProvider } from "./context/theme-context"
import { AboutPage } from "./pages/About"
import { HomePage } from "./pages/home"

function AppContent() {
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  // Trigger initial animation
  useEffect(() => {
    // Animation will be controlled by AnimatedLoader's onComplete callback
  }, [])

  const handleNavigation = (path: string) => {
    if (location.pathname === path) return

    setIsLoading(true)
    // Let AnimatedLoader's onComplete handle state change
  }

  return (
    <>
      {isLoading ? (
        <AnimatedLoader isVisible={isLoading} onComplete={() => {
          setIsLoading(false)
          navigate(location.pathname || "/") // Ensure navigation completes
        }} />
      ) : (
        <>
          <Navbar onNavigate={handleNavigation} />
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigation} />} />
            <Route path="/about" element={<AboutPage onNavigate={handleNavigation} />} />
            {/* <Route path="/services" element={<ServicesPage onNavigate={handleNavigation} />} />
            <Route path="/contact" element={<ContactPage onNavigate={handleNavigation} />} /> */}
          </Routes>
        </>
      )}
      <AnimatedLoader isVisible={isLoading} onComplete={() => {
        setIsLoading(false)
        navigate(location.pathname || "/") // Ensure navigation completes
      }} />
    </>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  )
}

export default App