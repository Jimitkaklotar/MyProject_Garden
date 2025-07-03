import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeroSection from './comonents/HeroSection'
import Navbar from './comonents/Navbar'
import Services from './comonents/Services'
import AboutSection from './comonents/AboutSection'
import StatsSection from './comonents/StatsSection'
import TestimonialsSection from './comonents/TestimonialsSection'
import FAQSection from './comonents/FAQSection'
import ContactSection from './comonents/ContactSection'
import Footer from './comonents/Footer'

function App() {


  return (
    <>
    <div className="overflow-hidden">
    <Navbar/>
    <HeroSection/>
    <Services/>
    <AboutSection/>
    <StatsSection/>
    <TestimonialsSection/>
    <FAQSection/>
    <ContactSection/>
    <Footer/>
    </div>
    </>
  )
}

export default App
