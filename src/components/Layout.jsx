import Header from './Header.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'

export default function Layout({ interest, children }) {
  return (
    <>
      <div aria-hidden="true" className="flex h-1.5">
        {['bg-indigo', 'bg-blue', 'bg-sky', 'bg-yellow', 'bg-coral', 'bg-magenta'].map((c) => (
          <div key={c} className={`flex-1 ${c}`} />
        ))}
      </div>
      <Header />
      <main>
        {children}
        <Contact interest={interest} />
      </main>
      <Footer />
    </>
  )
}
