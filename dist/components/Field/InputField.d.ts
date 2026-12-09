import type { InputHTMLAttributes, ReactNode } from "react";
export type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: ReactNode;
    /** Replaces the wrapper's classes (none by default). */
    containerClassName?: string;
    /** Replaces the label's default classes. */
    labelClassName?: string;
};
export declare const InputField: import("react").ForwardRefExoticComponent<InputHTMLAttributes<HTMLInputElement> & {
    label?: ReactNode;
    /** Replaces the wrapper's classes (none by default). */
    containerClassName?: string;
    /** Replaces the label's default classes. */
    labelClassName?: string;
} & import("react").RefAttributes<HTMLInputElement>>;
