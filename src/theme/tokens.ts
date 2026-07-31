export const colors = {
  canvas: "#FFF7EC",
  canvasAlt: "#CFB8F0",
  ink: "#13231B",
  inkSoft: "#38483F",
  dooey: "#F47A20",
  dooeySoft: "#F9B370",
  belle: "#B9A3EA",
  belleDeep: "#7158B5",
  action: "#F49BC1",
  actionPressed: "#E783AF",
  grow: "#A9D5B2",
  growDeep: "#5E9B72",
  deep: "#5E9B72",
  deepSoft: "#B9D9BF",
  sun: "#F7D65B",
  white: "#FFFFFF",
  gray: "#7B847F",
  grayLight: "#E7E1D8",
  pale: "#F1EAE0",
  lavender: "#E4D6FA",
  lavenderSoft: "#F2EBFF",
  pink: "#FFD7E7",
  blush: "#FFF0F6",
  red: "#B9475E",
  black: "#101713",
  transparent: "transparent",
};

export const radius = {
  xs: 10,
  sm: 14,
  md: 18,
  lg: 22,
  xl: 36,
  pill: 999,
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 44,
  xxxl: 56,
};

export const fonts = {
  display: "ArchivoBlack",
  playful: "FredokaBlack",
  strong: "InterBold",
  bold: "InterSemiBold",
  body: "Inter",
  mono: "Courier",
};

export const typography = {
  hero: {
    fontFamily: fonts.display,
    fontSize: 50,
    lineHeight: 49,
    fontWeight: "900" as const,
    letterSpacing: -2.2,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 37,
    fontWeight: "900" as const,
    letterSpacing: -1.1,
    color: colors.ink,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: "900" as const,
    letterSpacing: -0.45,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "500" as const,
    color: colors.inkSoft,
  },
  label: {
    fontFamily: fonts.strong,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "800" as const,
    color: colors.ink,
  },
  caption: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700" as const,
    color: colors.gray,
  },
};

export const shadow = {
  card: {
    shadowColor: colors.ink,
    shadowOpacity: 0.12,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  button: {
    shadowColor: colors.ink,
    shadowOpacity: 0.9,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
};

export const motion = {
  quick: 180,
  standard: 320,
  splash: 900,
};
