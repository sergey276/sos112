import { TriangleAlert } from 'lucide-react';

/** Výstražný pruh pre problémové stavy (napr. zlyhanie GPS). */
export default function AlertBanner({ title, children, action }) {
  return (
    <div className="alert-banner" role="alert">
      <TriangleAlert className="alert-banner__icon" size={28} aria-hidden="true" />
      <div className="alert-banner__copy">
        <p className="alert-banner__title">{title}</p>
        {children && <p className="alert-banner__text">{children}</p>}
        {action}
      </div>
    </div>
  );
}
