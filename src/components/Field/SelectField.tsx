import { forwardRef } from "react";
import type { ReactNode, SelectHTMLAttributes } from "react";
import { cx } from "../../helpers/cx";
import styles from "./Field.module.css";

export type SelectOption = {
  value: string | number;
  label: ReactNode;
};

export type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: ReactNode;
  /** Replaces the wrapper's classes (none by default). */
  containerClassName?: string;
  /** Replaces the label's default classes. */
  labelClassName?: string;
  /** Shorthand for plain options; `children` is used when this is absent. */
  options?: SelectOption[];
};

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, containerClassName, labelClassName, className, options, children, ...selectProps }, ref) => (
    <div className={containerClassName}>
      {label ? <label className={labelClassName || styles.label}>{label}</label> : null}
      <select ref={ref} className={cx(styles.control, className)} {...selectProps}>
        {options
          ? options.map((option) => (
              <option key={String(option.value)} value={option.value}>
                {option.label}
              </option>
            ))
          : children}
      </select>
    </div>
  )
);

SelectField.displayName = "SelectField";
