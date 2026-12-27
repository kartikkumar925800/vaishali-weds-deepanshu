import { useEffect, useRef, useState } from 'react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from './config/wedding';
import { isStudioRoute, readInitialGuestName, readInitialLanguage } from './lib/guest';
import { VelvetBackdrop } from './components/VelvetBackdrop';
import { PalaceDoorIntro } from './components/PalaceDoorIntro';
import { ScrollProgress } from './components/ScrollProgress';
import { HeroSection } from './components/HeroSection';
import { ScratchReveal } from './components/ScratchReveal';
import { BlessingsCard } from './components/BlessingsCard';
import { EventsTimeline } from './components/EventsTimeline';
import { VenueSection } from './components/VenueSection';
import { ChutkiCard } from './components/ChutkiCard';
import { FamilyFooter } from './components/FamilyFooter';
import { AudioToggle } from './components/AudioToggle';
import { LanguageToggle } from './components/LanguageToggle';
import { LinkStudio } from './components/LinkStudio';

export function App() {
  const [studioMode] = useState<boolean>(() => isStudioRoute());
  const [guestName] = useState<string | null>(() => readInitialGuestName());
  const [language, setLanguage] = useState<Language>(() => readInitialLanguage());
  const [doorKey, setDoorKey] = useState(0);
  const [revealStarted, setRevealStarted] = useState(false);
  const [doorsRemoved, setDoorsRemoved] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (studioMode || doorsRemoved) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorsRemoved, studioMode]);

  useEffect(() => {
    if (!WEDDING_CONFIG.audio.enabled) return;
    const audio = new Audio(WEDDING_CONFIG.audio.src);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.5;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleRevealStart = () => {
    setRevealStarted(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (WEDDING_CONFIG.audio.enabled && audioRef.current && !isPlaying) {
      void audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleReplayOpening = () => {
    setRevealStarted(false);
    setDoorsRemoved(false);
    setDoorKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (studioMode) {
    return (
      <VelvetBackdrop>
        <LinkStudio />
      </VelvetBackdrop>
    );
  }

  return (
    <LazyMotion features={domAnimation}>
      <VelvetBackdrop>
        <ScrollProgress />

        <div className="relative w-full">
          <div className="absolute right-4 top-4 z-30">
            <LanguageToggle language={language} onToggle={toggleLanguage} />
          </div>

          <HeroSection language={language} guestName={guestName} revealed={revealStarted} />
          <ScratchReveal language={language} />
          <BlessingsCard language={language} />
          <EventsTimeline language={language} />
          <VenueSection language={language} />
          <ChutkiCard language={language} />
          <FamilyFooter language={language} onReplayOpening={handleReplayOpening} />
        </div>

        {revealStarted && (
          <div
            className="fixed bottom-5 right-5 z-40 md:bottom-7 md:right-7"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            <AudioToggle playing={isPlaying} language={language} onToggle={toggleAudio} />
          </div>
        )}

        {!doorsRemoved && (
          <PalaceDoorIntro
            key={doorKey}
            guestName={guestName}
            language={language}
            onToggleLanguage={toggleLanguage}
            onRevealStart={handleRevealStart}
            onComplete={() => setDoorsRemoved(true)}
          />
        )}
      </VelvetBackdrop>
    </LazyMotion>
  );
}

export default App;
