import React from "react";

export default function FormField({
  label, name, value, onChange, type = "text",
  required = false, min, step, placeholder, error
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}{required && " *"}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        min={min}
        step={step}
        placeholder={placeholder}
        className={error ? "input-error" : ""}
      />
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}