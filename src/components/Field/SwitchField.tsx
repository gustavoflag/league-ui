import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../helpers/cx";
import styles from "./Field.module.css";

export type SwitchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
  /** Replaces the wrapper's classes (none by default). */
  containerClassName?: string;
  /** Replaces the label's default classes. */
  labelClassName?: string;
};

// A real checkbox drives this: it stays focusable, toggles with the keyboard and is announced as
// a switch. Track and knob are its siblings so `:checked ~` reaches them.
export const SwitchField = forwardRef<HTMLInputElement, SwitchFieldProps>(
  ({ label, containerClassName, labelClassName, className, disabled, ...inputProps }, ref) => (
    <div className={containerClassName}>
      {label ? <label className={labelClassName || styles.label}>{label}</label> : null}
      <label className={cx(styles.switch, disabled && styles.switchDisabled, className)}>
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          disabled={disabled}
          className={styles.switchInput}
          {...inputProps}
        />
        <span className={styles.track} />
        <span className={styles.knob} />
      </label>
    </div>
  )
);

SwitchField.displayName = "SwitchField";
