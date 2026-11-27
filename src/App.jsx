import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Edis from './components/Edis.jsx'
import Calpads from './components/Calpads.jsx'
import Veda from './components/Veda.jsx'
import Services from './components/Services.jsx'
import Founders from './components/Founders.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <div aria-hidden="true" className="flex h-1.5">
        {['bg-indigo', 'bg-blue', 'bg-sky', 'bg-yellow', 'bg-coral', 'bg-magenta'].map((c) => (
          <div key={c} className={`flex-1 ${c}`} />
        ))}
      </div>
      <Header />
      <main>
        <Hero />
        <Edis />
        <Calpads />
        <Veda />
        <Services />
        <Founders />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
