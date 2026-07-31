import { ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface CardProps {
  title?: string;
  children: ReactNode;
  tone?: "plain" | "pink" | "lavender" | "green" | "sun";
}

const toneColors = {
  plain: colors.white,
  pink: colors.pink,
  lavender: colors.lavender,
  green: colors.grow,
  sun: colors.sun,
};

export function Card({ title, children, tone = "plain" }: CardProps) {
  return (
    <View style={[styles.card, { backgroundColor: toneColors[tone] }]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.ink,
    shadowColor: colors.ink,
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  title: {
    fontWeight: "800",
    fontSize: 16,
    marginBottom: spacing.sm,
    color: colors.ink,
  },
});
