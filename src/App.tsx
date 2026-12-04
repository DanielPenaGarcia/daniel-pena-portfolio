import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'

export function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
      </main>
    </>
  )
}
