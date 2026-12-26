import { Outlet, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Nav } from './sections/Nav'
import { Footer } from './sections/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { Seitentitel } from './components/Seitentitel'
import Home from './pages/Home'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import AGB from './pages/AGB'
import Auftragsverarbeitung from './pages/Auftragsverarbeitung'
import AgbWellpoint from './pages/AgbWellpoint'
import AvvWellpoint from './pages/AvvWellpoint'
import UebungsplaeneVerkaufen from './pages/UebungsplaeneVerkaufen'
import Einrichtungen from './pages/Einrichtungen'
import UebungsplanSoftware from './pages/UebungsplanSoftware'
import UebungsplanSoftwareVergleich from './pages/UebungsplanSoftwareVergleich'
import PhysiotherapieSoftware from './pages/PhysiotherapieSoftware'
import DeinPlan from './pages/DeinPlan'
import PlanBauen from './pages/PlanBauen'
import TippsBestaetigen from './pages/TippsBestaetigen'
import NichtGefunden from './pages/NichtGefunden'

/** Kopf- und Fußzeile für alle Seiten außer dem Plan am Handy. */
function MitKopfUndFuss() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Seitentitel />
      <Routes>
        {/* Ziel des QR-Codes auf der Startseite (sections/start/planAdresse.ts). */}
        <Route path="/dein-plan" element={<DeinPlan />} />
        {/* Der Baukasten allein, zum Verlinken. */}
        <Route path="/plan" element={<PlanBauen />} />
        <Route element={<MitKopfUndFuss />}>
          <Route path="/" element={<Home />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/agb" element={<AGB />} />
          <Route path="/auftragsverarbeitung" element={<Auftragsverarbeitung />} />
          {/* Praxen über Wellpoint: Adressen sind Wellpoint zugesagt, nie ändern. */}
          <Route path="/agb-wellpoint" element={<AgbWellpoint />} />
          <Route path="/avv-wellpoint" element={<AvvWellpoint />} />
          <Route path="/uebungsplaene-verkaufen" element={<UebungsplaeneVerkaufen />} />
          <Route path="/einrichtungen" element={<Einrichtungen />} />
          <Route path="/uebungsplan-software" element={<UebungsplanSoftware />} />
          <Route path="/uebungsplan-software-vergleich" element={<UebungsplanSoftwareVergleich />} />
          <Route path="/physiotherapie-software" element={<PhysiotherapieSoftware />} />
          {/* Steht nur in der Mail mit dem Plan (api/plan-mail.ts). */}
          <Route path="/tipps-bestaetigen" element={<TippsBestaetigen />} />
          {/* Unbekannte Pfade -> Fehlerseite (404.html, echte 301s in vercel.json). */}
          <Route path="*" element={<NichtGefunden />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}
