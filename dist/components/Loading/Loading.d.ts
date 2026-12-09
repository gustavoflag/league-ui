export type LoadingProps = {
    isLoading: boolean;
    /** Spinner colour; defaults to the brand red. */
    color?: string;
    /** Diameter of the ring in px. */
    size?: number;
};
/** Full-screen dimmed overlay with a spinner, shown while `isLoading`. */
export declare const Loading: ({ isLoading, color, size }: LoadingProps) => import("react").JSX.Element | null;
