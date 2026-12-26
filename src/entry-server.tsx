import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { nichtGefunden, organisation, seiten, seitenOhneIndex, SITE_URL, strukturierteDaten } from './content/seo'
export { uebungen } from './content/uebungen'

/** Rendert eine Seite zu fertigem HTML (nur beim Bauen, siehe scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
