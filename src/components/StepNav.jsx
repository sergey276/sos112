import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function StepNav({ step, onBack }) {
  const { t } = useLanguage();

  return (
    <div className="step-nav">
      <button type="button" className="step-nav__back" onClick={onBack}>
        <ArrowLeft size={24} aria-hidden="true" />
        <span>{t.back}</span>
      </button>
      <p className="step-nav__indicator">{t.step(step)}</p>
    </div>
  );
}
