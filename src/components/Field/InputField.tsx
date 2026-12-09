import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../helpers/cx";
import styles from "./Field.module.css";

export type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode;
  /** Replaces the wrapper's classes (none by default). */
  containerClassName?: string;
  /** Replaces the label's default classes. */
  labelClassName?: string;
};

const DARK_SCHEME_TYPES = new Set(["datetime-local", "color"]);

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, containerClassName, labelClassName, className, type, ...inputProps }, ref) => {
    const baseClass = type === "checkbox" || type === "radio" ? styles.checkable : styles.control;

    return (
      <div className={containerClassName}>
        {label ? <label className={labelClassName || styles.label}>{label}</label> : null}
        <input
          ref={ref}
          type={type}
          className={cx(baseClass, type && DARK_SCHEME_TYPES.has(type) && styles.darkScheme, className)}
          {...inputProps}
        />
      </div>
    );
  }
);

InputField.displayName = "InputField";
