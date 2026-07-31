export const colors = {
  canvas: "#FFF8EF",
  canvasAlt: "#F5ECFF",
  ink: "#17221D",
  inkSoft: "#4E5A54",
  dooey: "#F47B2A",
  dooeySoft: "#FFE3CE",
  belle: "#B69BEA",
  belleDeep: "#7356B5",
  action: "#F69AC1",
  actionPressed: "#EA83AE",
  grow: "#B9D8BD",
  growDeep: "#4E8A61",
  deep: "#286443",
  deepSoft: "#DDEEE3",
  sun: "#F6D86C",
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
    fontSize: 40,
    lineHeight: 42,
    fontWeight: "900" as const,
    letterSpacing: -1.6,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 35,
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
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  button: {
    shadowColor: colors.ink,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
};

export const motion = {
  quick: 180,
  standard: 320,
  splash: 900,
};
