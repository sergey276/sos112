import { useState } from 'react';
import { Phone, RefreshCw } from 'lucide-react';
import AlertBanner from '../components/AlertBanner.jsx';
import Button from '../components/Button.jsx';
import LocationMap from '../components/LocationMap.jsx';
import ScreenLayout from '../components/ScreenLayout.jsx';
import StepNav from '../components/StepNav.jsx';
import TextAreaField from '../components/TextAreaField.jsx';
import { useFocusOnMount } from '../hooks/useFocusOnMount.js';
import { useSimulatedGps } from '../hooks/useSimulatedGps.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const LANDMARKS_FIELD_ID = 'landmarks';

/**
 * Krok 2/3 – poloha.
 * Hlavný scenár: GPS sa načíta a používateľ doplní orientačné body.
 * Problémový scenár: GPS zlyhá – zobrazí sa varovanie, možnosť skúsiť znova
 * a rýchle volanie 112; popis miesta je jediný zdroj polohy.
 */
export default function LocationScreen({
  initialLandmarks,
  simulateGpsFailure,
  focusHeading,
  onBack,
  onContinue,
}) {
  const { t } = useLanguage();
  const headingRef = useFocusOnMount(focusHeading);
  const { status, coords, retry } = useSimulatedGps(simulateGpsFailure);
  const [landmarks, setLandmarks] = useState(initialLandmarks);
  const [showError, setShowError] = useState(false);
  const gpsFailed = status === 'error';

  const handleChange = (value) => {
    setLandmarks(value);
    if (value.trim()) setShowError(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!landmarks.trim()) {
      setShowError(true);
      document.getElementById(LANDMARKS_FIELD_ID)?.focus();
      return;
    }
    onContinue({ landmarks: landmarks.trim(), coords });
  };

  return (
    <ScreenLayout
      as="form"
      noValidate
      onSubmit={handleSubmit}
      actions={
        <Button variant="primary" type="submit">
          {t.continue}
        </Button>
      }
    >
      <StepNav step={2} onBack={() => onBack({ landmarks })} />

      <h1 className="visually-hidden" tabIndex={-1} ref={headingRef}>
        {t.location.heading}
      </h1>

      {gpsFailed && (
        <AlertBanner
          title={t.location.gpsFailTitle}
          action={
            <Button variant="secondary" icon={RefreshCw} onClick={retry}>
              {t.location.retry}
            </Button>
          }
        >
          {t.location.gpsFailText}
        </AlertBanner>
      )}

      <div className="location-layout">
        <LocationMap status={status} coords={coords} />

        <div className="stack stack--md">
          <TextAreaField
            id={LANDMARKS_FIELD_ID}
            label={t.location.landmarksLabel}
            value={landmarks}
            onChange={handleChange}
            placeholder={t.location.landmarksPlaceholder}
            required
            error={showError ? t.location.landmarksError : ''}
            rows={3}
            voiceSample={t.location.landmarksVoiceSample}
          />

          {gpsFailed && (
            <Button variant="danger" icon={Phone} href="tel:112">
              {t.quickCall}
            </Button>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
}
