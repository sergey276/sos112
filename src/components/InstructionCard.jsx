/** tone: 'danger' | 'info' | 'accent' */
export default function InstructionCard({ icon: Icon, tone, title, detail }) {
  return (
    <li className={`instruction-card instruction-card--${tone}`}>
      <Icon className="instruction-card__icon" size={24} aria-hidden="true" />
      <div className="instruction-card__copy">
        <p className="instruction-card__title">{title}</p>
        <p className="instruction-card__detail">{detail}</p>
      </div>
    </li>
  );
}
