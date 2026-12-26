/**
 * Die Mail mit dem Plan aus dem Baukasten. Bewusst ohne Werbung: Sie enthält nur, was bestellt wurde,
 * und bei gesetztem Häkchen den Knopf zum Bestätigen (eine Bestätigungsmail darf nicht werben, § 174 TKG).
 */
import type { SendMailOptions } from 'nodemailer'
import { anzahlUebungen, dosisAusgeschrieben, type Plan } from '../src/content/plan.ts'
import { pomLogo, uebungsbild } from './planPdf.ts'

interface Inhalt {
  plan: Plan
  pdf: Buffer
  /** Adresse des Plans am Handy. */
  adresse: string
  /** Bestätigungslink, nur wenn das Häkchen gesetzt war. */
  tippsLink: string | null
  website: string
}

const ABSENDER = 'Place of Motion, Stefan Mikula, Feistritz 34, 9560 Feldkirchen'
const GRUND =
  'Du bekommst diese Mail, weil jemand deine Adresse auf placeofmotion.com eingegeben hat, um sich einen Plan zu schicken. Warst das nicht du, musst du nichts tun.'
const TIPPS = 'Du möchtest auch Tipps und Neues per E-Mail bekommen. Bestätige das bitte einmal, sonst schicke ich dir keine.'

export function planMail(inhalt: Inhalt): SendMailOptions {
  const { plan, pdf } = inhalt
  return {
    subject: 'Dein Übungsplan',
    text: alsText(inhalt),
    html: alsHtml(inhalt),
    attachments: [
      { filename: 'Dein-Uebungsplan.pdf', content: pdf, contentType: 'application/pdf' },
      { filename: 'logo.png', content: pomLogo(), cid: 'logo', contentDisposition: 'inline' },
      ...plan.uebungen.map(({ uebung }) => ({
        filename: `${uebung.id}.jpg`,
        content: uebungsbild(uebung.id),
        cid: uebung.id,
        contentDisposition: 'inline' as const,
      })),
    ],
  }
}

function einleitung({ uebungen }: Plan): string {
  return `hier ist der Plan, den du auf placeofmotion.com zusammengestellt hast, mit ${uebungen.length === 1 ? 'einer Übung' : anzahlUebungen(uebungen.length)}. Im Anhang ist er als PDF zum Ausdrucken. Am Handy öffnest du ihn hier:`
}

function alsText({ plan, adresse, tippsLink, website }: Inhalt): string {
  return [
    'Hallo,',
    einleitung(plan),
    adresse,
    plan.uebungen.map((z, i) => `${i + 1}. ${z.uebung.name}: ${dosisAusgeschrieben(z)}`).join('\n'),
    'Du liest das am Computer? Der QR-Code im PDF öffnet denselben Plan am Handy.',
    ...(tippsLink ? [`${TIPPS}\n${tippsLink}`] : []),
    'Bei Fragen antworte einfach auf diese Mail.',
    'Liebe Grüße\nStefan von Place of Motion',
    `--\n${GRUND}\n${ABSENDER}\n${website}/impressum`,
  ].join('\n\n')
}

const SCHRIFT = "font-family:Inter,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

function absatz(html: string, stil = ''): string {
  return `<p style="margin:0 0 16px;${SCHRIFT};font-size:16px;line-height:1.55;color:#161a0e;${stil}">${html}</p>`
}

function knopf(ziel: string, text: string, voll: boolean): string {
  const farben = voll
    ? 'background:#5f7524;color:#ffffff;border:2px solid #5f7524'
    : 'background:#ffffff;color:#161a0e;border:2px solid #161a0e'
  return `<a href="${sicher(ziel)}" style="display:inline-block;${farben};border-radius:10px;padding:13px 24px;${SCHRIFT};font-size:16px;font-weight:600;line-height:1.25;text-decoration:none">${text}</a>`
}

function alsHtml({ plan, adresse, tippsLink, website }: Inhalt): string {
  const uebungen = plan.uebungen
    .map(
      (z) => `<tr>
<td width="150" style="padding:8px 14px 8px 0;border-top:1px solid #e3e7d8"><img src="cid:${z.uebung.id}" width="136" height="77" alt="" style="display:block;border:0"></td>
<td style="padding:8px 0;border-top:1px solid #e3e7d8;${SCHRIFT};font-size:15px;line-height:1.4;color:#161a0e"><b style="font-weight:600">${sicher(z.uebung.name)}</b><br><span style="color:#565c49">${dosisAusgeschrieben(z)}${z.uebung.ki ? ' · Mit KI erzeugt' : ''}</span></td>
</tr>`,
    )
    .join('\n')
  return `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dein Übungsplan</title></head>
<body style="margin:0;padding:0;background:#f1f5e6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5e6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px"><tr><td style="padding:28px 24px 24px">
<img src="cid:logo" width="96" height="59" alt="Place of Motion" style="display:block;border:0;margin:0 0 22px">
${absatz('Hallo,')}
${absatz(sicher(einleitung(plan)))}
<p style="margin:0 0 22px">${knopf(adresse, 'Plan am Handy öffnen', true)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;border-bottom:1px solid #e3e7d8">
${uebungen}
</table>
${absatz('Du liest das am Computer? Der QR-Code im PDF öffnet denselben Plan am Handy.')}
${
  tippsLink
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;background:#f1f5e6;border-radius:12px"><tr><td style="padding:18px 18px 20px">
${absatz(TIPPS, 'margin:0 0 14px')}
${knopf(tippsLink, 'Ja, ich möchte Tipps', false)}
</td></tr></table>`
    : ''
}
${absatz('Bei Fragen antworte einfach auf diese Mail.')}
${absatz('Liebe Grüße<br>Stefan von Place of Motion', 'margin:0')}
</td></tr></table>
<p style="max-width:520px;margin:18px auto 0;${SCHRIFT};font-size:12.5px;line-height:1.5;color:#565c49">${GRUND}<br><br>${ABSENDER}<br><a href="${website}/impressum" style="color:#565c49">Impressum</a> · <a href="${website}/datenschutz" style="color:#565c49">Datenschutz</a></p>
</td></tr></table>
</body>
</html>`
}

function sicher(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
