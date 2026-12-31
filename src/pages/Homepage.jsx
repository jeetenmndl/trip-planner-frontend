import React from 'react'
import Navbar from '../components/common/Navbar'
import Hero from '../components/homeComponents/Hero'
import Features from '../components/homeComponents/Features'
import AboutSection from '../components/homeComponents/AboutSection'
import ContactSection from '../components/homeComponents/ContactSection'

const Homepage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <AboutSection />
      <ContactSection />
    </>
  )
}

export default Homepage