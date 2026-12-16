import { Route, Routes } from 'react-router-dom'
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
import NichtGefunden from './pages/NichtGefunden'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Seitentitel />
      <Nav />
      <Routes>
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
        {/* Unbekannte Pfade -> Fehlerseite (404.html, echte 301s in vercel.json). */}
        <Route path="*" element={<NichtGefunden />} />
      </Routes>
      <Footer />
    </MotionConfig>
  )
}
