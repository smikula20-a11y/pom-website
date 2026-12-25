import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { nichtGefunden, planAmHandy, seiten, type Seitenpfad } from '../content/seo'

/** Setzt Titel und Beschreibung beim Seitenwechsel im Browser. */
export function Seitentitel() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seite = pathname === '/dein-plan' ? planAmHandy : (seiten[pathname as Seitenpfad] ?? nichtGefunden)
    document.title = seite.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', seite.description)
  }, [pathname])
  return null
}
