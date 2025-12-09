import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Header from './components/Header.jsx'
import Hero  from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import DomainExpertise from './components/DomainExpertise.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certifications from './components/Certifications.jsx'
import Testimonials from './components/Testimonials.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { Toaster } from 'react-hot-toast'

function App() {

  return (
    <>
      <BrowserRouter>
      <div className="App bg-black text-white">
        <Header />
        <main>
          <Hero />
          <About />
          <Experience />
          <DomainExpertise />
          <Skills />
          <Projects />
          <Certifications />
          <Testimonials />
          <Education />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
    </>
  )
}

export default App
