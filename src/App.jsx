import { useState } from 'react';
import { TrackProvider, useTrack } from './context/TrackContext';
import { TRACK_DATA } from './data/trackData';
import Preloader from './components/Preloader';
import TopActions from './components/TopActions';
import FloatingDock from './components/FloatingDock';
import EliasHero from './components/ui/EliasHero';
import ViewfinderShowreel from './components/ViewfinderShowreel';
import UniverseSection from './components/UniverseSection';
import CapabilitiesStrip from './components/CapabilitiesStrip';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';

function PortfolioShell() {
  const { activeTrack, darkMode } = useTrack();
  const [selectedProject, setSelectedProject] = useState(null);
  const bgHex = darkMode ? TRACK_DATA[activeTrack].bgHex : '#F4F3EF';

  return (
    <div
      className="min-h-screen pb-24 text-[#0F172A] transition-colors duration-500 dark:text-slate-100"
      style={{ backgroundColor: bgHex }}
    >
      <Preloader />
      <TopActions />
      <FloatingDock />

      <main>
        <EliasHero />
        <ViewfinderShowreel onSelectProject={setSelectedProject} />
        <UniverseSection />
        <CapabilitiesStrip />
      </main>

      <Contact />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default function App() {
  return (
    <TrackProvider>
      <PortfolioShell />
    </TrackProvider>
  );
}
