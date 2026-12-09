import { Button } from "../Button/Button";
import { Modal } from "./Modal";
import styles from "./Modal.module.css";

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
export const ConfirmModal = ({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = "Cancelar",
  confirmVariant = "save",
  isBusy = false,
  onConfirm,
  onClose,
}: ConfirmModalProps) => (
  <Modal open={open} onClose={onClose} contentClassName={styles.confirm}>
    <div role="dialog" aria-label={title}>
      <h3 className={styles.confirmTitle}>{title}</h3>
      <p className={styles.confirmMessage}>{message}</p>
      <div className={styles.confirmActions}>
        <Button variant="muted" type="button" onClick={onClose} disabled={isBusy}>
          {cancelLabel}
        </Button>
        <Button variant={confirmVariant} type="button" onClick={onConfirm} disabled={isBusy}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  </Modal>
);
