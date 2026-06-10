import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { GlobalFloatingHearts } from './components/GlobalFloatingHearts';
import { ConductorThread } from './components/ConductorThread';
import { HeroSection } from './components/HeroSection';
import { MemoryTimeline } from './components/MemoryTimeline';
import { EnvelopeSection } from './components/EnvelopeSection';
import { LetterModal } from './components/LetterModal';

function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen selection:bg-[--color-terracota] selection:text-white">
      {/* Background Particles */}
      <GlobalFloatingHearts />

      {/* The Central Thread */}
      <ConductorThread />

      {/* Narrative Acts */}
      <HeroSection />

      <MemoryTimeline />

      <EnvelopeSection onOpenLetter={() => setIsLetterOpen(true)} />

      {/* Letter Modal */}
      <LetterModal isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </main>
  );
}

export default App;
