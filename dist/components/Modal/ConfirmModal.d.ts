export type ConfirmModalProps = {
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    /** Pass the translated "cancel" text; defaults to Portuguese. */
    cancelLabel?: string;
    /** "danger" for a confirm that destroys something rather than saves it. */
    confirmVariant?: "save" | "danger";
    isBusy?: boolean;
    onConfirm: () => void;
    onClose: () => void;
};
/** A styled stand-in for `window.confirm`, for the steps that cannot be undone. */
export declare const ConfirmModal: ({ open, title, message, confirmLabel, cancelLabel, confirmVariant, isBusy, onConfirm, onClose, }: ConfirmModalProps) => import("react").JSX.Element;
