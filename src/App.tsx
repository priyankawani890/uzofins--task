import { useEffect, useRef } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Hero } from './components/Hero';
import { PartnerLogos } from './components/PartnerLogos';
import { Statistics } from './components/Statistics';
import { Features } from './components/Features';
import { WhyUzoFin } from './components/WhyUzoFin';
import { APIs } from './components/APIs';
import { IndustryStandard } from './components/IndustryStandard';
import { Footer } from './components/Footer';

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add subtle click sound effect
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        try {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);

          oscillator.frequency.value = 800;
          oscillator.type = 'sine';

          gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.05);
        } catch (error) {
          // Silently fail if audio context is not available
        }
      }
    };
    
    document.addEventListener('click', handleClick);
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div 
      ref={appRef}
      className="relative min-h-screen w-full bg-black overflow-x-hidden"
    >
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Hero />
      <PartnerLogos />
      <Statistics />
      <Features />
      <WhyUzoFin />
      <APIs />
      <IndustryStandard />
      <Footer />
    </div>
  );
}