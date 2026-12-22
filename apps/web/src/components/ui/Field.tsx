import React from 'react';

interface FieldProps {
  id: string;
  label: string;
  hint?: React.ReactNode;
  error?: string;
  /** Marks the field "(optional)". Required fields carry no mark: they are the norm. */
  optional?: boolean;
  children: (describedBy: string | undefined) => React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ id, label, hint, error, optional, children }) => {
  const describedBy =
    [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {children(describedBy)}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
};

interface Extra {
  id: string;
  label: string;
  hint?: React.ReactNode;
  error?: string;
  optional?: boolean;
}

export type InputProps = Extra & React.InputHTMLAttributes<HTMLInputElement>;
export type TextAreaProps = Extra & React.TextareaHTMLAttributes<HTMLTextAreaElement>;
export type SelectProps = Extra &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: ReadonlyArray<{ value: string; label: string }>;
  };

const join = (...ids: Array<string | undefined>) => ids.filter(Boolean).join(' ') || undefined;

export const Input: React.FC<InputProps> = ({ id, label, hint, error, optional, ...props }) => (
  <Field {...{ id, label, hint, error, optional }}>
    {(describedBy) => (
      <input
        id={id}
        className="control"
        {...props}
        aria-invalid={error ? true : (props['aria-invalid'] ?? false)}
        aria-describedby={join(describedBy, props['aria-describedby'])}
      />
    )}
  </Field>
);

export const TextArea: React.FC<TextAreaProps> = ({
  id,
  label,
  hint,
  error,
  optional,
  ...props
}) => (
  <Field {...{ id, label, hint, error, optional }}>
    {(describedBy) => (
      <textarea
        id={id}
        className="control"
        rows={4}
        {...props}
        aria-invalid={error ? true : (props['aria-invalid'] ?? false)}
        aria-describedby={join(describedBy, props['aria-describedby'])}
      />
    )}
  </Field>
);

/** The platform's own select: keyboard, screen reader and phone picker for free. */
export const Select: React.FC<SelectProps> = ({
  id,
  label,
  hint,
  error,
  optional,
  options,
  ...props
}) => (
  <Field {...{ id, label, hint, error, optional }}>
    {(describedBy) => (
      <select
        id={id}
        className="control"
        {...props}
        aria-invalid={error ? true : (props['aria-invalid'] ?? false)}
        aria-describedby={join(describedBy, props['aria-describedby'])}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    )}
  </Field>
);

export type CheckProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: React.ReactNode;
  hint?: React.ReactNode;
};

/** A checkbox (or radio, with `type`) whose whole line is the target. */
export const Check: React.FC<CheckProps> = ({ label, hint, type = 'checkbox', ...props }) => (
  <label className="check">
    <input type={type} {...props} />
    <span>
      {label}
      {hint && <span className="check__hint">{hint}</span>}
    </span>
  </label>
);
