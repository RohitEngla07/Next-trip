import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import PageLoader from './components/layout/PageLoader'
import ScrollToTop from './components/layout/ScrollToTop'
import FloatingContactBar from './components/layout/FloatingContactBar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import TourPackages from './components/sections/TourPackages'
import Fleet from './components/sections/Fleet'
import WhyChooseUs from './components/sections/WhyChooseUs'
import Testimonials from './components/sections/Testimonials'
import Gallery from './components/sections/Gallery'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      <PageLoader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-orange focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="pb-20 lg:pb-0">
        <Hero />
        <About />
        <Services />
        <TourPackages />
        <Fleet />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingContactBar />
    </>
  )
}

export default App
