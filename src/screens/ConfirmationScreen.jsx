import { Phone } from 'lucide-react';
import Button from '../components/Button.jsx';
import InstructionCard from '../components/InstructionCard.jsx';
import ScreenLayout from '../components/ScreenLayout.jsx';
import { SAFETY_INSTRUCTIONS } from '../data/safetyInstructions.js';
import { useFocusOnMount } from '../hooks/useFocusOnMount.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Potvrdenie prijatia hlásenia a pokyny do príchodu pomoci. */
export default function ConfirmationScreen({ focusHeading, onNewReport }) {
  const { t } = useLanguage();
  const headingRef = useFocusOnMount(focusHeading);

  return (
    <ScreenLayout
      actions={
        <>
          <Button variant="primary" icon={Phone} href="tel:112">
            {t.confirmation.callDispatcher}
          </Button>
          <Button variant="text" onClick={onNewReport}>
            {t.confirmation.newReport}
          </Button>
        </>
      }
    >
      <section className="confirmation-card" aria-labelledby="confirmation-title">
        <h1
          id="confirmation-title"
          className="confirmation-card__title"
          tabIndex={-1}
          ref={headingRef}
        >
          {t.confirmation.title}
        </h1>
        <p className="confirmation-card__status">{t.confirmation.status}</p>
        <p className="confirmation-card__eta">{t.confirmation.eta}</p>
      </section>

      <section className="stack stack--md" aria-labelledby="guidance-title">
        <h2 id="guidance-title" className="title-lg">
          {t.confirmation.guidanceHeading}
        </h2>
        <ul className="instruction-list">
          {SAFETY_INSTRUCTIONS.map((item) => (
            <InstructionCard
              key={item.id}
              icon={item.icon}
              tone={item.tone}
              title={t.confirmation.instructions[item.id].title}
              detail={t.confirmation.instructions[item.id].detail}
            />
          ))}
        </ul>
      </section>
    </ScreenLayout>
  );
}
