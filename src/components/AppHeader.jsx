import { useLanguage } from '../i18n/LanguageContext.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';

export default function AppHeader() {
  const { t } = useLanguage();

  return (
    <header className="app-header">
      <p className="app-header__brand">{t.appName}</p>
      <LanguageSwitch />
    </header>
  );
}
