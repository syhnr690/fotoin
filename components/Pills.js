export default function Pills({ label, options, isOn, onPick }) {
  return (
    <div className="pills" role="group" aria-label={label}>
      {options.map(({ value, text }) => (
        <button key={value} type="button" aria-pressed={isOn(value)} onClick={() => onPick(value)}>
          {isOn(value) ? '✓ ' : ''}{text}
        </button>
      ))}
    </div>
  );
}
