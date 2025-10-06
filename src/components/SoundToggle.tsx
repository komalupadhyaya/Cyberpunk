import React, { useState, useEffect, useRef } from 'react';

interface SoundToggleProps {
  className?: string;
}

const SoundToggle: React.FC<SoundToggleProps> = ({ className = '' }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize Web Audio API
    if (isSoundEnabled && !audioContextRef.current) {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (error) {
        console.warn('Web Audio API not supported');
      }
    }

    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [isSoundEnabled]);

  const playAmbientSound = () => {
    if (!audioContextRef.current || isPlaying) return;

    try {
      const audioContext = audioContextRef.current;
      
      // Create oscillator for ambient cyberpunk sound
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Configure the sound
      oscillator.frequency.setValueAtTime(80, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(120, audioContext.currentTime + 2);
      oscillator.frequency.exponentialRampToValueAtTime(60, audioContext.currentTime + 4);
      
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.5);
      gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 2);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 4);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 4);
      
      oscillatorRef.current = oscillator;
      gainNodeRef.current = gainNode;
      setIsPlaying(true);
      
      oscillator.onended = () => {
        setIsPlaying(false);
        oscillatorRef.current = null;
        gainNodeRef.current = null;
      };
      
    } catch (error) {
      console.warn('Error playing ambient sound:', error);
      setIsPlaying(false);
    }
  };

  const toggleSound = async () => {
    if (!isSoundEnabled) {
      // Enable sound and resume audio context if needed
      if (audioContextRef.current?.state === 'suspended') {
        await audioContextRef.current.resume();
      }
      setIsSoundEnabled(true);
      setTimeout(playAmbientSound, 100);
    } else {
      // Disable sound
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
      }
      setIsSoundEnabled(false);
      setIsPlaying(false);
    }
  };

  return (
    <button
      onClick={toggleSound}
      className={`neon-button rounded-md text-xs md:text-sm font-mono relative ${className}`}
      title={isSoundEnabled ? 'Disable Ambient Sound' : 'Enable Ambient Sound'}
    >
      <span className="flex items-center space-x-1">
        <span>{isSoundEnabled ? '🔊' : '🔇'}</span>
        <span>SOUND</span>
        {isPlaying && (
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-green rounded-full animate-pulse"></span>
        )}
      </span>
    </button>
  );
};

export default SoundToggle;
