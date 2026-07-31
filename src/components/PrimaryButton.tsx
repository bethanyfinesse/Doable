import { ReactNode } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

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
    <Pressable style={[styles.button, small && styles.small]} onPress={onPress}>
      <Text style={[styles.label, small && styles.smallLabel]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.action,
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },
  small: {
    paddingVertical: spacing.sm,
  },
  label: {
    color: colors.white,
    fontWeight: "800",
    fontSize: 16,
  },
  smallLabel: {
    fontSize: 14,
  },
});
