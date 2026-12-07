import { useEffect } from 'react'
import { useLocation } from 'react-router'
import PromoBar from '../components/PromoBar.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import LeadForm from '../components/LeadForm.jsx'
import Evento from '../components/Evento.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import HowToStart from '../components/HowToStart.jsx'
import AboutUs from '../components/AboutUs.jsx'
import ProductCategories from '../components/ProductCategories.jsx'
import Faq from '../components/Faq.jsx'
import SocialSection from '../components/SocialSection.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppFloat from '../components/WhatsAppFloat.jsx'
import { SHOW_PRODUCTOS } from '../config.js'
import { useFundidoDeRuta } from '../hooks/useFundidoDeRuta.js'
import { useSeo } from '../hooks/useSeo.js'

// La landing ("/"), tal cual era antes de sumar la tienda
export default function Landing() {
  // Título y descripción de index.html (al volver desde la tienda)
  useSeo()
  const fundido = useFundidoDeRuta()

  // Al llegar desde la tienda a una sección ("/#quienes-somos"), se baja hasta ella
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash])

  return (
    <div className="bg-white text-slate-800 font-sans min-h-screen antialiased selection:bg-arbell-blue selection:text-white">
      <PromoBar />
      <Header />
      <main className={fundido}>
        <Hero />
        <LeadForm />
        <Evento />
        <WhyChooseUs />
        <HowToStart />
        <AboutUs />
        {SHOW_PRODUCTOS && <ProductCategories />}
        <Faq />
        <SocialSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
