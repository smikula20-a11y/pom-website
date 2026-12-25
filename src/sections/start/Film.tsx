import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

/** Ein Schalter für alle Filme der Seite: Der Anhalten-Knopf an einem Film hält alle an. */
const FilmSchalter = createContext({ angehalten: false, umschalten: () => {} })

export function FilmRahmen({ children }: { children: ReactNode }) {
  const [angehalten, setAngehalten] = useState(false)
  // Wer im Gerät „Bewegung reduzieren“ eingestellt hat, sieht zuerst nur Standbilder.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAngehalten(true)
  }, [])
  const wert = useMemo(() => ({ angehalten, umschalten: () => setAngehalten((a) => !a) }), [angehalten])
  return <FilmSchalter.Provider value={wert}>{children}</FilmSchalter.Provider>
}

/**
 * Kurzer Film ohne Ton in Endlosschleife. Lädt erst, wenn er in die Nähe des Bildschirms kommt, und
 * läuft nur dort. Er bleibt durchsichtig, bis sein erstes Bild da ist: Darunter liegt immer ein
 * Standbild (Hintergrund des umgebenden Kästchens), so flackert beim ersten Mal nichts.
 */
export function Film({
  src,
  srcHandy,
  beschreibung,
  gestartet = false,
}: {
  src: string
  /** Eigener Ausschnitt für schmale Bildschirme. */
  srcHandy?: string
  /** Text für Vorlesegeräte. Ohne Text gilt der Film als Schmuck. */
  beschreibung?: string
  /** Vom Menschen angetippt: läuft sofort und unabhängig vom Anhalten-Knopf. */
  gestartet?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const { angehalten } = useContext(FilmSchalter)
  const [sichtbar, setSichtbar] = useState(gestartet)
  const [bildDa, setBildDa] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || gestartet) return
    const beobachter = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), {
      rootMargin: '120px 0px',
      threshold: 0.05,
    })
    beobachter.observe(video)
    return () => beobachter.disconnect()
  }, [gestartet])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (sichtbar && !video.getAttribute('src')) {
      video.muted = true
      video.preload = 'auto'
      video.src = srcHandy && window.innerWidth <= 640 ? srcHandy : src
    }
    if (sichtbar && (gestartet || !angehalten)) {
      // Abgelehntes Abspielen (z. B. Stromsparmodus am iPhone): Dann bleibt das Standbild stehen.
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [sichtbar, angehalten, gestartet, src, srcHandy])

  // Erst zeigen, wenn wirklich ein Bild gezeichnet ist („timeupdate“ für ältere Browser).
  useEffect(() => {
    const video = ref.current
    if (!video?.requestVideoFrameCallback) return
    const nr = video.requestVideoFrameCallback(() => setBildDa(true))
    return () => video.cancelVideoFrameCallback(nr)
  }, [])

  return (
    <video
      ref={ref}
      className={bildDa ? 'film an' : 'film'}
      muted
      loop
      playsInline
      preload="none"
      aria-label={beschreibung}
      aria-hidden={beschreibung ? undefined : true}
      onTimeUpdate={(e) => {
        if (e.currentTarget.currentTime > 0) setBildDa(true)
      }}
    />
  )
}

export function AnhaltenKnopf() {
  const { angehalten, umschalten } = useContext(FilmSchalter)
  return (
    <button type="button" className="halt" aria-label={angehalten ? 'Videos abspielen' : 'Videos anhalten'} onClick={umschalten}>
      {angehalten ? <AbspielZeichen /> : <PauseZeichen />}
    </button>
  )
}

export function AbspielZeichen() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 2.5l9 5.5-9 5.5z" />
    </svg>
  )
}

export function PauseZeichen() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 3h3v10H4zM9.5 3h3v10h-3z" />
    </svg>
  )
}
