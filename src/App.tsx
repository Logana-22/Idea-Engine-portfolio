import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IDENTITY, ORBIT_DESTINATIONS } from './data/portfolioData';
import { LivingUniverseBackground } from './components/LivingUniverseBackground';
import { Navbar } from './components/Navbar';
import { HeroEarthSection } from './components/HeroEarthSection';
import { AboutCosmicSection } from './components/AboutCosmicSection';
import { PlanetsProjectsSection } from './components/PlanetsProjectsSection';
import { StarSkillsSection } from './components/StarSkillsSection';
import { AchievementsUniverseSection } from './components/AchievementsUniverseSection';
import { OrbitalJourneySection } from './components/OrbitalJourneySection';
import { BeyondHorizonContact } from './components/BeyondHorizonContact';
import { CertificateModal } from './components/CertificateModal';

interface PreviewDoc {
  title: string;
  imageUrl: string;
  downloadName?: string;
}

export function App() {
  const [previewDoc, setPreviewDoc] = useState<PreviewDoc | null>(null);

  const openResume = () => {
    setPreviewDoc({
      title: 'Logana Latchmi E. — Resume',
      imageUrl: IDENTITY.resumeUrl,
      downloadName: 'Logana_Latchmi_E_Resume.png',
    });
  };

  const openPreviewImage = (title: string, imageUrl: string) => {
    setPreviewDoc({ title, imageUrl });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#02050C] text-[#EAF5FF]">
        <LivingUniverseBackground />

        <div className="relative z-10">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-[#65DDF5] focus:bg-[#02050C] focus:px-4 focus:py-2 focus:font-interface focus:text-xs focus:text-[#EAF5FF]"
          >
            Skip to main content
          </a>

          <Navbar onOpenResume={openResume} />

          <main id="main-content">
            <HeroEarthSection />
            <AboutCosmicSection onOpenResume={openResume} />
            <PlanetsProjectsSection />
            <StarSkillsSection />
            <AchievementsUniverseSection onPreviewImage={openPreviewImage} />
            <OrbitalJourneySection onPreviewImage={openPreviewImage} />
            <BeyondHorizonContact />
          </main>

          <footer className="border-t border-[#4B8DFF]/15 bg-[#02050C]/60 py-12 backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#EAF5FF]">
                  {IDENTITY.brand} — {IDENTITY.name}
                </p>
                <p className="mt-1 font-interface text-xs tracking-[0.18em] text-[#65DDF5]/80">
                  {IDENTITY.tagline}.
                </p>
              </div>

              <nav aria-label="Footer cosmic navigation" className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href="#hero"
                  className="focus-ring font-interface text-xs uppercase tracking-[0.14em] text-[#EAF5FF]/70 hover:text-[#65DDF5]"
                >
                  Earth
                </a>
                {ORBIT_DESTINATIONS.map((dest) => (
                  <a
                    key={dest.id}
                    href={dest.href}
                    className="focus-ring font-interface text-xs uppercase tracking-[0.14em] text-[#EAF5FF]/70 hover:text-[#65DDF5]"
                  >
                    {dest.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="focus-ring font-interface text-xs uppercase tracking-[0.14em] text-[#EAF5FF]/70 hover:text-[#65DDF5]"
                >
                  Contact
                </a>
              </nav>

              <p className="font-interface text-xs text-[#EAF5FF]/55">
                © 2026 {IDENTITY.shortName}
              </p>
            </div>
          </footer>
        </div>

        <CertificateModal
          title={previewDoc?.title ?? ''}
          imageUrl={previewDoc?.imageUrl ?? null}
          downloadName={previewDoc?.downloadName}
          onClose={() => setPreviewDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
