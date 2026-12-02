export default function IncidentCard({ icon: Icon, iconColor, label, selected, onSelect }) {
  return (
    <button
      type="button"
      className="incident-card"
      aria-pressed={selected}
      onClick={onSelect}
      style={{ '--incident-icon-color': iconColor }}
    >
      <Icon className="incident-card__icon" size={40} strokeWidth={1.5} aria-hidden="true" />
      <span className="incident-card__label">{label}</span>
    </button>
  );
}
