import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrollt bei Routenwechsel nach oben — oder, wenn ein Hash gesetzt ist,
 * zur Ziel-Section. So funktionieren die Nav-Anker (z. B. /#preise) auch
 * von einer Unterseite (Impressum/Datenschutz/AGB) aus.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // rAF: warten, bis die Home-Sektionen im DOM sind (Route gerade gewechselt).
      let abgebrochen = false
      const raf = requestAnimationFrame(async () => {
        const el = document.getElementById(hash.slice(1))
        if (!el) return window.scrollTo(0, 0)
        // Erst messen (das fordert fehlende Schriften an), dann auf sie warten: Sonst brechen die
        // Überschriften während des Rollens um und der Sprung landet daneben.
        el.getBoundingClientRect()
        await document.fonts.ready
        if (!abgebrochen) el.scrollIntoView({ behavior: 'smooth' })
      })
      return () => {
        abgebrochen = true
        cancelAnimationFrame(raf)
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
