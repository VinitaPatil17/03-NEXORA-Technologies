import { MotionConfig } from 'motion/react'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ServicesSection from './components/ServicesSection'
import WhyNexoraSection from './components/WhyNexoraSection'
import WorkSection from './components/WorkSection'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WorkSection />
          <WhyNexoraSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
