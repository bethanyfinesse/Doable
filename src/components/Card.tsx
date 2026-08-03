import { ReactNode } from "react";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { border, colors, fonts, radius, spacing } from "@/theme/tokens";

interface CardProps {
  title?: string;
  children: ReactNode;
  tone?: "plain" | "pink" | "lavender" | "green" | "sun" | "orange";
  style?: StyleProp<ViewStyle>;
  outlined?: boolean;
}

const toneColors = {
  plain: colors.white,
  pink: colors.pink,
  lavender: colors.lavenderSoft,
  green: colors.deepSoft,
  sun: "#FFF5C9",
  orange: colors.dooeySoft,
};

export function Card({ title, children, tone = "plain", style, outlined = false }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: toneColors[tone] },
        outlined && styles.outlined,
        style,
      ]}
    >
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 0,
  },
  outlined: {
    borderWidth: border.default,
    borderColor: colors.ink,
  },
  title: {
    fontFamily: fonts.strong,
    fontWeight: "900",
    fontSize: 17,
    marginBottom: spacing.sm,
    color: colors.ink,
  },
});
