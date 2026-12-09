import type { ReactNode, SelectHTMLAttributes } from "react";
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
export declare const SelectField: import("react").ForwardRefExoticComponent<SelectHTMLAttributes<HTMLSelectElement> & {
    label?: ReactNode;
    /** Replaces the wrapper's classes (none by default). */
    containerClassName?: string;
    /** Replaces the label's default classes. */
    labelClassName?: string;
    /** Shorthand for plain options; `children` is used when this is absent. */
    options?: SelectOption[];
} & import("react").RefAttributes<HTMLSelectElement>>;
