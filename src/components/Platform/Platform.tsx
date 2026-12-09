import { Size } from "../../constants/size";
import { cx } from "../../helpers/cx";
import pc from "../../assets/platforms/PC.svg";
import ps from "../../assets/platforms/PS.svg";
import xbox from "../../assets/platforms/XBox.webp";
import styles from "../Controller/Icon.module.css";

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

const DEFAULT_LABELS: PlatformLabels = { pc: "PC", ps: "PlayStation", xbox: "Xbox" };

const SVG_SIZES = { [Size.SMALL]: styles.s20, [Size.MEDIUM]: styles.s25, [Size.LARGE]: styles.s32 };
const XBOX_SIZES = { [Size.SMALL]: styles.s24, [Size.MEDIUM]: styles.s30, [Size.LARGE]: styles.s32 };

const ICONS = {
  PC: { src: pc, label: "pc", sizes: SVG_SIZES },
  PS4: { src: ps, label: "ps", sizes: SVG_SIZES },
  PS5: { src: ps, label: "ps", sizes: SVG_SIZES },
  "XBOX ONE": { src: xbox, label: "xbox", sizes: XBOX_SIZES },
  "XBOX SERIES": { src: xbox, label: "xbox", sizes: XBOX_SIZES },
} as const;

/** The driver's platform as an icon. */
export const Platform = ({ platform, size = Size.MEDIUM, className, labels }: PlatformProps) => {
  const icon = ICONS[platform as keyof typeof ICONS];
  if (!icon) return platform;

  return (
    <img
      alt={{ ...DEFAULT_LABELS, ...labels }[icon.label]}
      src={icon.src}
      className={cx(styles.icon, styles.ml5, icon.sizes[size], className)}
    />
  );
};
