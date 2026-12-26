import React from "react";

export const Theme = ({ children }) => <>{children}</>;

export const Card = ({ children, ...rest }) => (
  <div data-testid="astryx-card" {...rest}>
    {children}
  </div>
);

export const Button = ({
  label,
  isLoading,
  isDisabled,
  variant,
  size,
  width,
  onClick,
  type = "button",
  ...rest
}) => (
  <button
    type={type}
    disabled={isDisabled || isLoading}
    aria-busy={isLoading || undefined}
    onClick={onClick}
    {...rest}
  >
    {isLoading ? "Loading…" : label}
  </button>
);

export const TextInput = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  isRequired,
  isDisabled,
  status,
  description,
}) => (
  <label>
    <span>{label}</span>
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      required={isRequired}
      disabled={isDisabled}
      aria-invalid={status?.type === "error" || undefined}
      onChange={(e) => onChange && onChange(e.target.value, e)}
    />
    {status?.message && <span>{status.message}</span>}
  </label>
);

export const Selector = ({ label, options = [], value, onChange, isDisabled }) => (
  <label>
    <span>{label}</span>
    <select
      value={value || ""}
      disabled={isDisabled}
      onChange={(e) => onChange && onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </label>
);

export const FileInput = ({ label, accept, onChange, isDisabled, status }) => (
  <label>
    <span>{label}</span>
    <input
      type="file"
      accept={accept}
      disabled={isDisabled}
      onChange={(e) => onChange && onChange(e.target.files?.[0] || null)}
    />
    {status?.message && <span>{status.message}</span>}
  </label>
);

export const Banner = ({ status, title, description }) => (
  <div role="alert" data-status={status}>
    <strong>{title}</strong>
    {description && <span>{description}</span>}
  </div>
);

export const Spinner = ({ label }) => <div role="status">{label || "Loading"}</div>;
