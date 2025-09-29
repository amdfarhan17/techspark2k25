import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Coordinators from './components/Coordinators';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingRegisterButton from './components/FloatingRegisterButton';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <Hero />
        <Events />
        <Schedule />
        <Coordinators />
        <FAQ />
        <Contact />
        <Footer />
        <FloatingRegisterButton />
      </div>
    </ThemeProvider>
  );
}

export default App;