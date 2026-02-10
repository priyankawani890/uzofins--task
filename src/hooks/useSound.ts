import { useCallback } from 'react';

type SoundType = 'click' | 'hover' | 'success';

export function useSound() {
  const playSound = useCallback((type: SoundType) => {
    // Sound frequencies for different interactions
    const frequencies: Record<SoundType, number> = {
      click: 800,
      hover: 600,
      success: 1000,
    };

    // Create a simple beep using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequencies[type];
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }, []);

  return { playSound };
}
