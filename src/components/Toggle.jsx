/** Accessible two-option segmented control (radio group semantics). */
export default function Toggle({ legend, name, value, options, onChange }) {
  return (
    <fieldset className="toggle">
      <legend>{legend}</legend>
      <div className="toggle__options">
        {options.map((o) => (
          <label key={o.value} className={value === o.value ? "is-on" : undefined}>
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
