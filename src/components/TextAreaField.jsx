import { useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useSpeechInput } from '../hooks/useSpeechInput.js';

const FALLBACK_LISTENING_MS = 1500;

// Správy pre jednotlivé chyby rozpoznávania reči.
function errorMessage(code, t) {
  if (code === 'not-allowed' || code === 'service-not-allowed') return t.voice.denied;
  if (code === 'no-speech') return t.voice.noSpeech;
  return t.voice.error;
}

/**
 * Viacriadkové textové pole s hlasovým vstupom.
 * Na podporovaných zariadeniach (Chrome, Edge, Safari vrátane mobilov)
 * používa skutočné rozpoznávanie reči cez mikrofón; inde ako náhrada
 * vloží ukážkový text (`voiceSample`), aby prototyp fungoval všade.
 */
export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  error = '',
  rows = 3,
  voiceSample,
}) {
  const { t, lang } = useLanguage();
  const [fallbackListening, setFallbackListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState('');
  const timerRef = useRef(null);
  const valueRef = useRef(value);
  const errorId = `${id}-error`;

  // Aktuálna hodnota pre asynchrónne doplnenie (používateľ môže medzitým písať).
  valueRef.current = value;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const appendText = (text) => {
    const current = valueRef.current.trim();
    onChange(current ? `${current} ${text}` : text);
  };

  const speech = useSpeechInput({
    lang,
    onText: appendText,
    onError: (code) => setVoiceHint(errorMessage(code, t)),
  });

  // Náhrada pre prehliadače bez rozpoznávania reči (napr. Firefox, http na LAN).
  const startFallback = () => {
    if (fallbackListening) return;
    setFallbackListening(true);
    timerRef.current = setTimeout(() => {
      setFallbackListening(false);
      appendText(voiceSample);
      setVoiceHint(t.voice.simulated);
    }, FALLBACK_LISTENING_MS);
  };

  const listening = speech.supported ? speech.listening : fallbackListening;

  const handleVoiceClick = () => {
    setVoiceHint('');
    if (speech.supported) {
      speech.toggle();
    } else {
      startFallback();
    }
  };

  let statusText = voiceHint;
  if (listening) statusText = t.voice.listening;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      <div className={`field__control${error ? ' field__control--invalid' : ''}`}>
        <textarea
          id={id}
          className="field__input"
          rows={rows}
          value={value}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        {voiceSample && (
          <button
            type="button"
            className={`field__voice${listening ? ' field__voice--listening' : ''}`}
            aria-label={listening ? t.voice.stop : t.voice.start}
            aria-pressed={listening}
            onClick={handleVoiceClick}
          >
            {listening && speech.supported ? (
              <Square size={20} fill="currentColor" aria-hidden="true" />
            ) : (
              <Mic size={24} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <p className="field__status" role="status">
        {statusText}
      </p>

      {error && (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
