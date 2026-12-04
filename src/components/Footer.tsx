import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="site-footer section-shell">
      <p><span aria-hidden="true">DP</span> {profile.name}</p>
      <p>Diseñado y desarrollado con React + TypeScript.</p>
    </footer>
  )
}
