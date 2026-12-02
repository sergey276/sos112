/**
 * Skupina prepínačov (radio) v podobe tlačidiel.
 * Natívne <input type="radio"> zabezpečí ovládanie šípkami na klávesnici.
 */
export default function ChoiceGroup({ name, labelledBy, options, value, onChange }) {
  return (
    <div className="choice-group" role="radiogroup" aria-labelledby={labelledBy}>
      {options.map((option) => (
        <label key={option.value} className="choice">
          <input
            className="choice__input"
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span className="choice__label">{option.label}</span>
        </label>
      ))}
    </div>
  );
}
