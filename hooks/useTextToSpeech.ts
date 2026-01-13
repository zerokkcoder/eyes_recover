import { useState, useEffect, useRef, useCallback } from 'react';

export function useTextToSpeech(initialEnabled = true) {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [supported, setSupported] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
      synthRef.current = window.speechSynthesis;
      
      // Load preference
      const saved = localStorage.getItem('tts-enabled');
      if (saved !== null) {
        setEnabled(saved === 'true');
      }
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled(prev => {
      const next = !prev;
      localStorage.setItem('tts-enabled', String(next));
      return next;
    });
  }, []);

  const speak = useCallback((text: string) => {
    if (!supported || !enabled || !synthRef.current) return;

    // Cancel any current speaking
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN'; // Default to Chinese
    utterance.rate = 1.0;
    
    synthRef.current.speak(utterance);
  }, [supported, enabled]);

  const cancel = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  }, []);

  return {
    speak,
    cancel,
    enabled,
    setEnabled,
    supported,
    toggle
  };
}
