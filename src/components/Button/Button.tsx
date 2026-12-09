import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cx } from "../../helpers/cx";
import styles from "./Button.module.css";

export type ButtonVariant =
  | "default"
  | "save"
  | "danger"
  | "warning"
  | "info"
  | "muted"
  | "success"
  | "ghost"
  | "solid";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", className, ...buttonProps }, ref) => (
    <button ref={ref} className={cx(styles.button, styles[variant], className)} {...buttonProps} />
  )
);

Button.displayName = "Button";
