export function SelectField({ children, id, label, required = false, ...selectProps }) {
  return (
    <label className="form-field" htmlFor={id}>
      <span>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
      </span>
      <select id={id} required={required} {...selectProps}>
        {children}
      </select>
    </label>
  );
}

export function TextField({ id, label, required = false, ...inputProps }) {
  return (
    <label className="form-field" htmlFor={id}>
      <span>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
      </span>
      <input id={id} required={required} {...inputProps} />
    </label>
  );
}
