import Nav from './components/Nav'
import Hero from './components/Hero'
import ScrollVideo from './components/ScrollVideo'
import Studio from './components/Studio'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div className="noise-overlay" />
      <Nav />
      <main>
        <Hero />
        <ScrollVideo />
        <Studio />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
