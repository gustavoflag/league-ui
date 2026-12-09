import type { ReactNode } from "react";
export type ModalProps = {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    /** Added to the panel's classes: size, border and background are the caller's. */
    contentClassName?: string;
    /** Accessible name of the × button. */
    closeLabel?: string;
};
/** Centred panel over a dimmed backdrop. Clicking the backdrop or × calls `onClose`. */
export declare const Modal: ({ open, onClose, children, contentClassName, closeLabel }: ModalProps) => import("react").JSX.Element | null;
