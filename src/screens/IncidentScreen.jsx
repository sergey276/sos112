import { Phone } from 'lucide-react';
import AppHeader from '../components/AppHeader.jsx';
import Button from '../components/Button.jsx';
import IncidentCard from '../components/IncidentCard.jsx';
import ScreenLayout from '../components/ScreenLayout.jsx';
import { INCIDENT_TYPES } from '../data/incidentTypes.js';
import { useFocusOnMount } from '../hooks/useFocusOnMount.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Krok 1/3 – výber typu udalosti. Výber karty hneď pokračuje na ďalší krok. */
export default function IncidentScreen({ selectedType, focusHeading, onSelect }) {
  const { t } = useLanguage();
  const headingRef = useFocusOnMount(focusHeading);

  return (
    <ScreenLayout
      actions={
        <Button variant="danger" icon={Phone} href="tel:112">
          {t.quickCall}
        </Button>
      }
    >
      <AppHeader />

      <section className="stack stack--lg" aria-labelledby="incident-title">
        <div className="stack stack--sm">
          <h1 id="incident-title" className="title-xl" tabIndex={-1} ref={headingRef}>
            {t.incident.title}
          </h1>
          <p className="text-muted">{t.incident.description}</p>
        </div>

        <ul className="incident-grid">
          {INCIDENT_TYPES.map((type) => (
            <li key={type.id}>
              <IncidentCard
                icon={type.icon}
                iconColor={type.iconColor}
                label={t.incident.types[type.id]}
                selected={selectedType === type.id}
                onSelect={() => onSelect(type.id)}
              />
            </li>
          ))}
        </ul>
      </section>
    </ScreenLayout>
  );
}
