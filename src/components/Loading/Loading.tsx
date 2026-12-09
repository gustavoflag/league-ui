import type { CSSProperties } from "react";
import styles from "./Loading.module.css";

export type LoadingProps = {
  isLoading: boolean;
  /** Spinner colour; defaults to the brand red. */
  color?: string;
  /** Diameter of the ring in px. */
  size?: number;
};

/** Full-screen dimmed overlay with a spinner, shown while `isLoading`. */
export const Loading = ({ isLoading, color = "#db242d", size = 150 }: LoadingProps) => {
  if (!isLoading) return null;

  const spinnerVars = { "--lu-spinner-color": color, "--lu-spinner-size": `${size}px` } as CSSProperties;

  return (
    <div className={styles.overlay} role="status" aria-busy="true" aria-label="Loading">
      <span className={styles.spinner} style={spinnerVars}>
        <span className={styles.ring} />
        <span className={styles.dot} />
      </span>
    </div>
  );
};
