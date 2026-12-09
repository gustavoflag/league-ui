import type { ButtonHTMLAttributes } from "react";
export type ButtonVariant = "default" | "save" | "danger" | "warning" | "info" | "muted" | "success" | "ghost" | "solid";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
} & import("react").RefAttributes<HTMLButtonElement>>;
