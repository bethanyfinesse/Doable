import Svg, { Circle, G, Line, Path, Polyline, Rect } from "react-native-svg";
import { doablePalette } from "../assets/palette";

export type IconName =
  | "home" | "impact" | "crew" | "profile"
  | "calendar" | "clock" | "lightning" | "sun" | "custom-date"
  | "arrow-right" | "arrow-left" | "chevron-right" | "lock" | "edit"
  | "user" | "group" | "heart" | "sparkle" | "location" | "remote" | "duration" | "accessibility"
  | "check" | "plus" | "notification" | "settings" | "share" | "close" | "reset" | "play" | "mail" | "contacts" | "google" | "apple" | "phone" | "info" | "alert" | "code"
  | "tutoring" | "organizing" | "design" | "tech" | "driving" | "cooking" | "cleanup" | "just-time"
  | "kids" | "hunger" | "seniors" | "animals" | "environment" | "community" | "faith" | "education" | "mental-health"
  | "food-bag" | "book" | "donation-box" | "gift" | "note" | "dog" | "recycle" | "plant" | "food-can" | "meal"
  | "radio" | "radio-selected" | "poll-send"
  | "flower" | "hill" | "flag" | "burst" | "blob" | "circle" | "wave";

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 24, className, color = doablePalette.ink, strokeWidth = 1.8 }: IconProps) {
  const common = { fill: "none", stroke: color, strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" className={className} accessibilityElementsHidden>
      <G {...common}>{renderIcon(name, color)}</G>
    </Svg>
  );
}

export function PollIndicator({ progress, color = doablePalette.yellow }: { progress: number; color?: string }) {
  const value = Math.max(4, Math.min(96, progress));
  return (
    <Svg width="100%" height={14} viewBox="0 0 100 14" preserveAspectRatio="none" accessibilityElementsHidden>
      <Rect x="1" y="1" width="98" height="12" rx="6" fill={doablePalette.white} stroke={doablePalette.ink} strokeWidth="1.5" />
      <Rect x="2.5" y="2.5" width={value} height="9" rx="4.5" fill={color} />
    </Svg>
  );
}

function renderIcon(name: IconName, color: string) {
  switch (name) {
    case "home": return <><Path d="M3.5 10.5 12 3.8l8.5 6.7"/><Path d="M5.5 9.4V21h13V9.4M9.5 21v-6h5v6"/></>;
    case "impact": return <><Path d="M12 21S4 16.4 4 9.8A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 16.4 12 21 12 21Z"/><Path d="m7.5 13 2.6-2.6 2.2 2.2 4.2-4.2"/></>;
    case "crew": return <><Circle cx="12" cy="7" r="2.5"/><Circle cx="5.5" cy="10" r="2"/><Circle cx="18.5" cy="10" r="2"/><Path d="M7.5 20c.3-4 1.8-6 4.5-6s4.2 2 4.5 6M2 20c.2-3 1.3-4.7 3.5-4.7M22 20c-.2-3-1.3-4.7-3.5-4.7"/></>;
    case "group": return <><Circle cx="8" cy="8" r="3"/><Circle cx="17" cy="9" r="2.5"/><Path d="M2.8 20c.4-4 2.2-6 5.2-6s4.8 2 5.2 6M14 15c3.8-.6 6.2 1.1 6.7 4.5"/></>;
    case "profile": return <><Circle cx="12" cy="12" r="10"/><Circle cx="12" cy="9" r="3"/><Path d="M6.5 19c.5-4 2.3-6 5.5-6s5 2 5.5 6"/></>;
    case "user": return <><Circle cx="12" cy="8" r="3.5"/><Path d="M4.5 21c.5-5 3-7.5 7.5-7.5s7 2.5 7.5 7.5"/></>;
    case "calendar": case "custom-date": return <><Rect x="3" y="5" width="18" height="16" rx="3"/><Path d="M7 3v4M17 3v4M3 10h18"/>{name === "custom-date" ? <Path d="M8 14h3M8 17h6"/> : <Path d="M8 14h2M14 14h2M8 17h2M14 17h2"/>}</>;
    case "clock": case "duration": return <><Circle cx="12" cy="12" r="9"/><Path d="M12 7v5l3.5 2"/></>;
    case "just-time": return <><Path d="M7 3h10M7 21h10M8 4c0 4 1.5 6 4 8-2.5 2-4 4-4 8M16 4c0 4-1.5 6-4 8 2.5 2 4 4 4 8"/></>;
    case "lightning": return <Path d="m13.5 2-7 11h5L10.5 22l7-12h-5Z" fill={color} stroke="none"/>;
    case "sun": return <><Circle cx="12" cy="12" r="3.5" fill={color} stroke="none"/><Path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></>;
    case "arrow-right": return <><Path d="M4 12h15"/><Polyline points="14,6 20,12 14,18"/></>;
    case "arrow-left": return <><Path d="M20 12H5"/><Polyline points="10,6 4,12 10,18"/></>;
    case "chevron-right": return <Polyline points="9,5 16,12 9,19"/>;
    case "lock": return <><Rect x="5" y="10" width="14" height="11" rx="3"/><Path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>;
    case "edit": return <><Path d="m4 20 4.5-1 10-10-3.5-3.5-10 10Z"/><Path d="m13.8 6.7 3.5 3.5M4 20l1-4.5"/></>;
    case "design": return <><Path d="M5 4h14v16H5Z"/><Circle cx="9" cy="9" r="2" fill={doablePalette.pink} stroke="none"/><Path d="m8 17 3-4 2 2 2-3 2 5Z"/></>;
    case "heart": return <Path d="M12 21S3.5 16.4 3.5 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2.5C20.5 16.4 12 21 12 21Z"/>;
    case "seniors": return <><Path d="M12 21S3.5 16.4 3.5 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2.5C20.5 16.4 12 21 12 21Z"/><Path d="M12 9v6M9 12h6"/></>;
    case "sparkle": return <><Path d="M12 2.5c.6 5.3 2.2 7 7.5 7.5-5.3.6-7 2.2-7.5 7.5-.6-5.3-2.2-7-7.5-7.5 5.3-.6 7-2.2 7.5-7.5Z"/><Path d="M19 16.5c.2 2 1 2.8 3 3-2 .2-2.8 1-3 3-.2-2-1-2.8-3-3 2-.2 2.8-1 3-3Z"/></>;
    case "location": return <><Path d="M20 10c0 5.7-8 11-8 11S4 15.7 4 10a8 8 0 1 1 16 0Z"/><Circle cx="12" cy="10" r="2.5"/></>;
    case "remote": return <><Rect x="3" y="4" width="18" height="13" rx="2"/><Path d="M8 21h8M12 17v4"/></>;
    case "accessibility": return <><Circle cx="12" cy="4" r="2"/><Path d="M4 8h16M12 8v6m0 0-5 7m5-7 5 7M8 8l4 4 4-4"/></>;
    case "check": return <Polyline points="4,12.5 9.5,18 20,6"/>;
    case "organizing": return <><Rect x="5" y="4" width="14" height="17" rx="2"/><Path d="M9 4V2h6v2M8 10l2 2 4-4M8 16h8"/></>;
    case "plus": return <><Line x1="12" y1="4" x2="12" y2="20"/><Line x1="4" y1="12" x2="20" y2="12"/></>;
    case "notification": return <><Path d="M5 17h14l-2-3v-4a5 5 0 0 0-10 0v4Z"/><Path d="M10 20h4"/></>;
    case "settings": return <><Circle cx="12" cy="12" r="3"/><Path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></>;
    case "share": return <><Path d="m3 11 18-8-7 18-2.5-7.5Z"/><Path d="M11.5 13.5 21 3"/></>;
    case "poll-send": return <><Path d="M3 5h8M3 10h6M3 15h4"/><Path d="m11 13 10-4-4 10-1.5-4.5Z"/></>;
    case "close": return <><Path d="m5 5 14 14M19 5 5 19"/></>;
    case "reset": return <><Path d="M4 8V3m0 0h5M4 3l3.2 3.2A8 8 0 1 1 4.8 15"/></>;
    case "play": return <Path d="m8 5 11 7-11 7Z" fill={color} stroke="none"/>;
    case "mail": case "note": return <><Rect x="3" y="5" width="18" height="14" rx="2"/><Path d="m4 7 8 6 8-6"/></>;
    case "contacts": return <><Rect x="5" y="3" width="15" height="18" rx="2"/><Path d="M5 7H3M5 12H3M5 17H3"/><Circle cx="12.5" cy="9" r="2"/><Path d="M8.5 17c.4-2.6 1.8-4 4-4s3.6 1.4 4 4"/></>;
    case "google": return <Path d="M20 12.2c0-.7-.1-1.4-.2-2H12v3.5h4.5a4 4 0 0 1-1.7 2.5v2.3h2.9c1.7-1.6 2.3-3.8 2.3-6.3ZM12 20c2.4 0 4.4-.8 5.8-2.1l-2.9-2.3c-.8.5-1.8.9-2.9.9-2.3 0-4.3-1.6-5-3.7H4v2.4A8.8 8.8 0 0 0 12 20ZM7 12.8A5.3 5.3 0 0 1 7 9.4V7H4a8.8 8.8 0 0 0 0 8.2ZM12 5.5c1.3 0 2.5.5 3.4 1.3L18 4.3A8.5 8.5 0 0 0 4 7l3 2.4c.7-2.3 2.7-3.9 5-3.9Z" fill={color} stroke="none"/>;
    case "apple": return <><Path d="M16 12c0-2 1.6-3 2-3.3A4.3 4.3 0 0 0 14.6 7c-1.4-.2-2.8.9-3.5.9-.7 0-1.8-.9-3-.8a4.5 4.5 0 0 0-3.8 2.3C2.7 12.2 4 16.3 5.5 18.5c.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2-1.1 2.8-2.2a10 10 0 0 0 1.2-2.5A4 4 0 0 1 16 12Z" fill={color} stroke="none"/><Path d="M14.5 5.5c.6-.8 1.1-2 1-3-1 .1-2.2.7-2.9 1.5-.6.7-1.1 1.9-1 2.9 1.1.1 2.2-.6 2.9-1.4Z" fill={color} stroke="none"/></>;
    case "phone": return <Path d="M7 3h3l1.3 5-2 1.4a15 15 0 0 0 5.3 5.3l1.4-2 5 1.3v3c0 2.2-1.8 4-4 4C9.3 21 3 14.7 3 7c0-2.2 1.8-4 4-4Z"/>;
    case "info": return <><Circle cx="12" cy="12" r="9"/><Path d="M12 11v6M12 7h.01"/></>;
    case "alert": return <><Path d="M12 3 2.5 21h19Z"/><Path d="M12 9v5M12 17h.01"/></>;
    case "code": return <><Path d="M8 3 6 21M18 3l-2 18M3 9h18M2 15h18"/></>;
    case "tutoring": case "book": return <><Path d="M3 5c4-1 7 0 9 2v13c-2-2-5-3-9-2Z"/><Path d="M21 5c-4-1-7 0-9 2v13c2-2 5-3 9-2Z"/></>;
    case "education": return <><Path d="m2 9 10-5 10 5-10 5Z"/><Path d="M6 11v5c3 3 9 3 12 0v-5M22 9v7"/></>;
    case "tech": return <><Rect x="4" y="4" width="16" height="16" rx="3"/><Path d="M9 9h6v6H9ZM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M20 9h3M1 15h3M20 15h3"/></>;
    case "driving": return <><Path d="m5 15 1.5-7h11l1.5 7"/><Rect x="3" y="12" width="18" height="7" rx="2"/><Circle cx="7" cy="18" r="1.5"/><Circle cx="17" cy="18" r="1.5"/></>;
    case "cooking": return <><Path d="M6 10h12v9H6Z"/><Path d="M9 10V7a3 3 0 0 1 6 0v3M4 19h16"/></>;
    case "cleanup": return <><Path d="m8 4 8 16M5 18h13l-2 4H7Z"/><Path d="m6 5 5-2"/></>;
    case "kids": return <><Circle cx="12" cy="12" r="8"/><Circle cx="9" cy="10" r="1" fill={color} stroke="none"/><Circle cx="15" cy="10" r="1" fill={color} stroke="none"/><Path d="M9 15c2 1.5 4 1.5 6 0M8 4 6 2M16 4l2-2"/></>;
    case "hunger": return <><Path d="M12 21c-4-3-6-6-6-10a6 6 0 0 1 12 0c0 4-2 7-6 10Z"/><Path d="M12 5c1-2 3-3 5-3"/></>;
    case "animals": case "dog": return <><Circle cx="8" cy="8" r="2"/><Circle cx="16" cy="8" r="2"/><Circle cx="5" cy="13" r="2"/><Circle cx="19" cy="13" r="2"/><Path d="M12 11c4 0 6 3 5 6-1 3-4 2-5 1-1 1-4 2-5-1-1-3 1-6 5-6Z"/></>;
    case "environment": case "plant": return <><Path d="M12 21V10"/><Path d="M12 13C6 13 4 9 4 5c5 0 8 2 8 8ZM12 16c6 0 8-4 8-8-5 0-8 2-8 8Z"/></>;
    case "community": return <><Circle cx="12" cy="6" r="2.5"/><Circle cx="6" cy="10" r="2"/><Circle cx="18" cy="10" r="2"/><Path d="M7 20c.3-4 2-6 5-6s4.7 2 5 6M2.5 20c.2-3 1.3-4.5 3.5-4.5M21.5 20c-.2-3-1.3-4.5-3.5-4.5"/></>;
    case "faith": return <><Path d="M12 3v18M7 8h10"/></>;
    case "mental-health": case "blob": return <Path d="M12 3c5 0 9 3.5 9 8.5S17.5 21 12 20c-5.5 1-9-3.5-9-8.5S7 3 12 3Z"/>;
    case "food-bag": return <><Path d="M6 8h12l1 13H5Z" fill={doablePalette.orange}/><Path d="M9 8c0-4 6-4 6 0"/><Path d="M9 13c2 2 4 2 6 0"/></>;
    case "donation-box": return <><Path d="M4 9h16v11H4Z" fill={doablePalette.orange}/><Path d="m4 9 4-4h8l4 4M12 9v11"/><Path d="M10 13c1-2 3-2 4 0 0 2-2 3-2 3s-2-1-2-3Z" fill={doablePalette.ink}/></>;
    case "gift": return <><Rect x="3" y="9" width="18" height="12" rx="2"/><Path d="M12 9v12M3 13h18M12 9H8a3 3 0 1 1 4-3Zm0 0h4a3 3 0 1 0-4-3Z"/></>;
    case "recycle": return <><Path d="m12 3 3 5h-3c-2 0-3 .6-4 2M19 11l-3 5-1.5-2.5c-1-1.7-2-2.2-4-2M9 20H3l1.5-2.5c1-1.7 1-3 0-4.5"/></>;
    case "food-can": return <><Path d="M7 5h10v15H7Z"/><Path d="M7 5c0-2 10-2 10 0M7 20c0 2 10 2 10 0"/><Path d="M10 10h4v5h-4Z"/></>;
    case "meal": return <><Rect x="3" y="6" width="18" height="14" rx="3"/><Path d="M3 11h18M9 11v9M15 11v9"/></>;
    case "radio": return <Circle cx="12" cy="12" r="9"/>;
    case "radio-selected": return <><Circle cx="12" cy="12" r="9"/><Circle cx="12" cy="12" r="4" fill={color} stroke="none"/></>;
    case "flower": return <><Circle cx="12" cy="12" r="3" fill={doablePalette.yellow}/><Circle cx="12" cy="6" r="4" fill={doablePalette.pink}/><Circle cx="18" cy="12" r="4" fill={doablePalette.pink}/><Circle cx="12" cy="18" r="4" fill={doablePalette.pink}/><Circle cx="6" cy="12" r="4" fill={doablePalette.pink}/></>;
    case "hill": return <Path d="M1 22C5 12 10 10 13 16c3-8 7-8 10 6Z" fill={doablePalette.green} stroke="none"/>;
    case "flag": return <><Path d="M5 22V3"/><Path d="M6 4h13l-3 4 3 4H6Z" fill={doablePalette.green}/><Path d="M11 8c1-2 3-2 4 0 0 2-2 3-2 3s-2-1-2-3Z" fill={doablePalette.pink} stroke="none"/></>;
    case "burst": return <><Path d="M5 7 2 4M10 5 9 1M4 12H0"/></>;
    case "circle": return <Circle cx="12" cy="12" r="10" fill={color} stroke="none"/>;
    case "wave": return <Path d="M1 13c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3"/>;
    default: return <Circle cx="12" cy="12" r="8"/>;
  }
}
