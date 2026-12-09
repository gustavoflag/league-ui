import type { MouseEvent, ReactNode } from "react";
import { cx } from "../../helpers/cx";
import styles from "./Modal.module.css";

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
export const Modal = ({ open, onClose, children, contentClassName, closeLabel = "Close" }: ModalProps) => {
  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={cx(styles.content, contentClassName)} onClick={(event: MouseEvent) => event.stopPropagation()}>
        <button type="button" className={styles.close} onClick={onClose} aria-label={closeLabel}>
          ×
        </button>
        {children}
      </div>
    </div>
  );
};
