import { KnopfPaar } from '../components/KnopfPaar'
import { Container, Reveal } from '../components/primitives'
import { finalCta, reden } from '../content/site'

/** Grünes Schlussband der Unterseiten. Die Startseite hat einen eigenen Schluss (sections/start/Schluss.tsx). */
export function FinalCta({
  heading = finalCta.heading,
  text = finalCta.transparency,
}: {
  heading?: string
  text?: string
}) {
  return (
    <section id="final-cta" className="pom-band-olive-gradient">
      <Container className="section" style={{ maxWidth: 760, textAlign: 'center' }}>
        <Reveal>
          <div className="pom-band-eyebrow" style={{ marginBottom: 16 }}>
            {finalCta.eyebrow}
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(26px, 3.4vw, 34px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              color: '#fff',
              margin: 0,
              maxWidth: 620,
              textWrap: 'pretty',
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 17,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,.9)',
              margin: '20px auto 0',
              maxWidth: 560,
              textWrap: 'pretty',
            }}
          >
            {text}
          </p>
          <KnopfPaar stelle="schluss" mitte aufOlive style={{ marginTop: 32 }} />
          <p className="final-reden">
            {reden.frage}{' '}
            <a href={reden.telHref}>{reden.anrufen}</a> oder{' '}
            <a href={reden.whatsappHref} target="_blank" rel="noopener noreferrer">
              {reden.whatsapp}
            </a>
            :{' '}
            <a href={reden.telHref} className="final-reden__nummer">
              {reden.nummer}
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
