import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface OutlineButtonProps {
  children: ReactNode;
  onPress: () => void;
  icon?: string;
  disabled?: boolean;
}

export function OutlineButton({ children, onPress, icon, disabled = false }: OutlineButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
    >
      {icon ? (
        <View style={styles.iconBubble}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
      ) : null}
      <Text style={styles.label}>{children}</Text>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    borderWidth: 1.5,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: colors.white,
    gap: spacing.sm,
  },
  iconBubble: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.pale,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 15,
  },
  label: {
    flex: 1,
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "800",
    fontSize: 15,
    textAlign: "center",
  },
  chevron: {
    color: colors.ink,
    fontFamily: fonts.strong,
    fontWeight: "900",
    fontSize: 24,
    lineHeight: 26,
  },
  pressed: {
    backgroundColor: colors.pale,
    transform: [{ scale: 0.995 }],
  },
  disabled: {
    opacity: 0.45,
  },
});
