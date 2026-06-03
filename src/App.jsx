import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Testimonials from './components/Testimonials'
import GithubStats from './components/GithubStats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Preloader from "./components/Preloader"

function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Timeline />
      <Testimonials />
      <GithubStats />
      <Contact />
      <Footer />
    </>
  )
}

export default App;
