import { ReactNode } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, fonts } from "@/theme/tokens";

interface PrimaryButtonProps {
  children: ReactNode;
  onPress: () => void;
  small?: boolean;
}

export function PrimaryButton({
  children,
  onPress,
  small,
}: PrimaryButtonProps) {
  return (
    <Pressable style={[styles.button, small && styles.small]} onPress={onPress} accessibilityRole="button">
      <Text style={[styles.label, small && styles.smallLabel]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.action,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },
  small: {
    paddingVertical: spacing.sm,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 16,
  },
  smallLabel: {
    fontSize: 14,
  },
});
