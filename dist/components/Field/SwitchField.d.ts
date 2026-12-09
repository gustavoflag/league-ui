import type { InputHTMLAttributes, ReactNode } from "react";
export type SwitchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    label?: ReactNode;
    /** Replaces the wrapper's classes (none by default). */
    containerClassName?: string;
    /** Replaces the label's default classes. */
    labelClassName?: string;
};
export declare const SwitchField: import("react").ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    label?: ReactNode;
    /** Replaces the wrapper's classes (none by default). */
    containerClassName?: string;
    /** Replaces the label's default classes. */
    labelClassName?: string;
} & import("react").RefAttributes<HTMLInputElement>>;
