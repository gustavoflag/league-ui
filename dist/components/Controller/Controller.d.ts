import { Size } from "../../constants/size";
export type ControllerLabels = {
    wheel: string;
    controller: string;
    mouse: string;
};
export type ControllerProps = {
    /** WHEEL, CONTROLLER or MOUSE get an icon; anything else is shown as text. */
    controller: string;
    size?: Size;
    className?: string;
    /** Alt texts, e.g. from the app's translations. Defaults to Portuguese. */
    labels?: Partial<ControllerLabels>;
};
/** The driver's input device as an icon. KEYBOARD has no icon and falls back to its label. */
export declare const Controller: ({ controller, size, className, labels }: ControllerProps) => string | import("react").JSX.Element;
