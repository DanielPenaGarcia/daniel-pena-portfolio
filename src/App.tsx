import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Experience } from './components/Experience'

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
      </main>
    </>
  )
}
