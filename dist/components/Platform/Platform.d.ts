import { Size } from "../../constants/size";
export type PlatformLabels = {
    pc: string;
    ps: string;
    xbox: string;
};
export type PlatformProps = {
    /** PC, PS4/PS5 or XBOX ONE/XBOX SERIES get an icon; anything else is shown as text. */
    platform: string;
    size?: Size;
    className?: string;
    /** Alt texts, e.g. from the app's translations. */
    labels?: Partial<PlatformLabels>;
};
/** The driver's platform as an icon. */
export declare const Platform: ({ platform, size, className, labels }: PlatformProps) => string | import("react").JSX.Element;
