import { useLanguage } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="language-switch" role="group" aria-label={t.languageLabel}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className="language-switch__option"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
