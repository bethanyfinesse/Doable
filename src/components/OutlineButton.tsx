import { ReactNode } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface OutlineButtonProps {
  children: ReactNode;
  onPress: () => void;
}

export function OutlineButton({ children, onPress }: OutlineButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },
  label: {
    color: colors.ink,
    fontWeight: "700",
    fontSize: 16,
  },
});
