import { useEffect, useRef, useState } from 'react';
import { Siren } from 'lucide-react';
import Button from '../components/Button.jsx';
import ChoiceGroup from '../components/ChoiceGroup.jsx';
import ScreenLayout from '../components/ScreenLayout.jsx';
import StepNav from '../components/StepNav.jsx';
import TextAreaField from '../components/TextAreaField.jsx';
import { useFocusOnMount } from '../hooks/useFocusOnMount.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const SENDING_MS = 1200;

/** Krok 3/3 – zranení a stručný popis. Odoslanie je simulované. */
export default function DetailsScreen({
  initialInjured,
  initialDescription,
  focusHeading,
  onBack,
  onSubmit,
}) {
  const { t } = useLanguage();
  const headingRef = useFocusOnMount(focusHeading);
  const [injured, setInjured] = useState(initialInjured);
  const [description, setDescription] = useState(initialDescription);
  const [sending, setSending] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const injuryOptions = [
    { value: 'yes', label: t.details.yes },
    { value: 'no', label: t.details.no },
    { value: 'unknown', label: t.details.unknown },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    timerRef.current = setTimeout(() => {
      // Bez odpovede sa hlásenie odošle ako „neviem“ – odoslanie sa nesmie zablokovať.
      onSubmit({ injured: injured ?? 'unknown', description: description.trim() });
    }, SENDING_MS);
  };

  return (
    <ScreenLayout
      as="form"
      noValidate
      onSubmit={handleSubmit}
      actions={
        <>
          <p className="visually-hidden" role="status">
            {sending ? t.details.sending : ''}
          </p>
          <Button variant="danger" icon={Siren} type="submit" disabled={sending}>
            {sending ? t.details.sending : t.details.send}
          </Button>
        </>
      }
    >
      <StepNav step={3} onBack={() => onBack({ injured, description })} />

      <div className="stack stack--md">
        <h1 id="injury-question" className="title-lg" tabIndex={-1} ref={headingRef}>
          {t.details.question}
        </h1>
        <ChoiceGroup
          name="injured"
          labelledBy="injury-question"
          options={injuryOptions}
          value={injured}
          onChange={setInjured}
        />
      </div>

      <TextAreaField
        id="description"
        label={t.details.descriptionLabel}
        value={description}
        onChange={setDescription}
        placeholder={t.details.descriptionPlaceholder}
        rows={5}
        voiceSample={t.details.descriptionVoiceSample}
      />
    </ScreenLayout>
  );
}
