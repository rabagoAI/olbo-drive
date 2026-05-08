import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Catalogue from './components/Catalogue'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-dark min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Catalogue />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
