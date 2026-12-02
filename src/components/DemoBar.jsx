import { useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * Ovládanie prototypu – nie je súčasťou návrhu aplikácie.
 * Umožňuje predviesť problémový scenár (zlyhanie GPS).
 */
export default function DemoBar({ simulateGpsFailure, onChange }) {
  const { t } = useLanguage();

  return (
    <aside className="demo-bar" aria-label={t.demo.label}>
      <span className="demo-bar__title">{t.demo.label}</span>
      <label className="demo-bar__option">
        <input
          type="checkbox"
          checked={simulateGpsFailure}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{t.demo.gpsFail}</span>
      </label>
    </aside>
  );
}
