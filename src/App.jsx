import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import TechStack from './components/TechStack'
import Metrics from './components/Metrics'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ background: '#050a14', minHeight: '100vh', color: '#e2e8f0' }}>
      <Navbar />
      <Hero />
      <Features />
      <TechStack />
      <Metrics />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
