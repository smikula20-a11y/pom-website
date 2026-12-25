import { useMemo } from 'react'
import { encode } from 'uqr'

/** Echter QR-Code. Er wird im Browser gezeichnet, die Adresse geht an keinen Dienst. */
export function QrCode({ adresse, beschreibung }: { adresse: string; beschreibung?: string }) {
  const { groesse, linien } = useMemo(() => zeichne(adresse), [adresse])
  return (
    <svg
      className="qr"
      viewBox={`0 0 ${groesse} ${groesse}`}
      shapeRendering="crispEdges"
      role={beschreibung ? 'img' : undefined}
      aria-label={beschreibung}
      aria-hidden={beschreibung ? undefined : true}
    >
      <path d={linien} />
    </svg>
  )
}

/** Dunkle Felder zeilenweise als waagrechte Streifen, damit das SVG klein bleibt. */
function zeichne(adresse: string) {
  const { data, size } = encode(adresse, { ecc: 'L', border: 0 })
  let linien = ''
  data.forEach((zeile, y) => {
    for (let x = 0; x < size; x++) {
      if (!zeile[x]) continue
      const anfang = x
      while (zeile[x + 1]) x++
      linien += `M${anfang} ${y}h${x - anfang + 1}v1h-${x - anfang + 1}z`
    }
  })
  return { groesse: size, linien }
}
