function FormField({ label, name, error, as = 'input', children, ...props }) {
  const Tag = as;

  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {as === 'select' ? (
        <select id={name} name={name} aria-invalid={Boolean(error)} {...props}>
          {children}
        </select>
      ) : (
        <Tag id={name} name={name} aria-invalid={Boolean(error)} {...props} />
      )}
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}

export default FormField;
