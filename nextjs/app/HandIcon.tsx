import type { CSSProperties } from "react";
import { HAND_ICONS, HAND_ICON_VIEW_BOX, type HandIconName } from "./handIcons";

/** A small hand-drawn pictogram, used where the site once had emoji. Decorative only. */
export default function HandIcon({
  name,
  className,
  style,
}: {
  name: HandIconName;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox={HAND_ICON_VIEW_BOX}
      width="1em"
      height="1em"
      aria-hidden="true"
      // Static markup from our generated icon file, not user input.
      dangerouslySetInnerHTML={{ __html: HAND_ICONS[name] }}
    />
  );
}
