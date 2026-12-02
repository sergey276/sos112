import { useCallback, useEffect, useRef, useState } from 'react';

// Web Speech API: štandardný názov + webkit prefix (Chrome, Edge, Safari vrátane iOS).
const SpeechRecognitionImpl =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

// Rozpoznávanie reči funguje len v zabezpečenom kontexte (https alebo localhost).
export const speechSupported =
  Boolean(SpeechRecognitionImpl) &&
  (typeof window === 'undefined' || window.isSecureContext !== false);

const RECOGNITION_LANGS = { sk: 'sk-SK', en: 'en-US' };

/**
 * Skutočné rozpoznávanie reči cez mikrofón zariadenia.
 * `onText` dostane rozpoznanú vetu, `onError` kód chyby
 * ('not-allowed', 'no-speech', 'network', …).
 * Ak `supported` je false, volajúci má použiť náhradné správanie.
 */
export function useSpeechInput({ lang, onText, onError }) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const callbacksRef = useRef({ onText, onError });
  callbacksRef.current = { onText, onError };

  // Upratanie pri odchode z obrazovky.
  useEffect(() => () => recognitionRef.current?.abort(), []);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    if (!speechSupported || recognitionRef.current) return;

    const recognition = new SpeechRecognitionImpl();
    recognitionRef.current = recognition;
    recognition.lang = RECOGNITION_LANGS[lang] ?? RECOGNITION_LANGS.sk;
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
        .trim();
      if (transcript) callbacksRef.current.onText(transcript);
    };

    recognition.onerror = (event) => {
      // 'aborted' vzniká aj pri bežnom zastavení – nie je to chyba pre používateľa.
      if (event.error !== 'aborted') callbacksRef.current.onError?.(event.error);
    };

    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };

    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      callbacksRef.current.onError?.('start-failed');
    }
  }, [lang]);

  const toggle = useCallback(
    () => (listening ? stop() : start()),
    [listening, start, stop],
  );

  return { supported: speechSupported, listening, toggle };
}
