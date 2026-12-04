import { Header } from './components/Header'
import { Hero } from './components/Hero'

export function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
      </main>
    </>
  )
}
