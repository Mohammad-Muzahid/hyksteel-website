import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './styles/theme';

// Import Components
import SplashScreen from './components/UI/SplashScreen';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Services from './components/Sections/Services';
import Projects from './components/Sections/Projects';
import LayeredSections from './components/Sections/LayeredSections';
import Contact from './components/Sections/Contact';
import Footer from './components/Layout/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProjectsScreen from './components/Sections/ProjectsScreen';
import OngoingProjectsScreen from './components/Sections/OngoingProjectsScreen';
import ServicesScreen from './components/Sections/ServicesScreen';
import Chatbot from './components/Chatbot/Chatbot';

import './styles/global.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Simulate loading time for splash screen
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  // Home component that contains all your main sections
  const Home = () => (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <LayeredSections />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <Routes>
            {/* Home route */}
            <Route path="/" element={<Home />} />
            
            {/* Projects screen route - NO Navbar/Footer wrapper */}
            <Route path="/projects" element={<ProjectsScreen />} />

            <Route path="/ongoing-projects" element={<OngoingProjectsScreen />} />
            
            {/* Services screen route - NO Navbar/Footer wrapper */}
            <Route path="/services/:serviceId?" element={<ServicesScreen />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;