import { Size } from "../../constants/size";
import { cx } from "../../helpers/cx";
import joystick from "../../assets/controls/joystick.webp";
import keyboardAndMouse from "../../assets/controls/keyboardAndMouse.webp";
import wheel from "../../assets/controls/wheel.webp";
import styles from "./Icon.module.css";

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

const DEFAULT_LABELS: ControllerLabels = { wheel: "Volante", controller: "Controle", mouse: "Mouse" };

const ICONS = {
  WHEEL: {
    src: wheel,
    label: "wheel",
    margin: styles.ml3,
    sizes: { [Size.SMALL]: styles.s24, [Size.MEDIUM]: styles.s30, [Size.LARGE]: styles.s32 },
  },
  CONTROLLER: {
    src: joystick,
    label: "controller",
    margin: styles.ml5,
    sizes: { [Size.SMALL]: styles.s20x24, [Size.MEDIUM]: styles.s23x30, [Size.LARGE]: styles.s32x40 },
  },
  MOUSE: {
    src: keyboardAndMouse,
    label: "mouse",
    margin: styles.ml5,
    sizes: { [Size.SMALL]: styles.s20x24, [Size.MEDIUM]: styles.s30, [Size.LARGE]: styles.s32x40 },
  },
} as const;

/** The driver's input device as an icon. KEYBOARD has no icon and falls back to its label. */
export const Controller = ({ controller, size = Size.MEDIUM, className, labels }: ControllerProps) => {
  const icon = ICONS[controller as keyof typeof ICONS];
  if (!icon) return controller;

  return (
    <img
      alt={{ ...DEFAULT_LABELS, ...labels }[icon.label]}
      src={icon.src}
      className={cx(styles.icon, icon.margin, icon.sizes[size], className)}
    />
  );
};
