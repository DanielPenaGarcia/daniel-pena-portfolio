import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useLanguage } from './i18n/LanguageContext'

export function App() {
  const { copy } = useLanguage()

  return (
    <>
      <a className="skip-link" href="#contenido">{copy.skipLink}</a>
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
