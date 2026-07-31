import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface OutlineButtonProps {
  children: ReactNode;
  onPress: () => void;
  icon?: IconName;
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
          <Icon name={icon} size={17} />
        </View>
      ) : null}
      <Text style={styles.label}>{children}</Text>
      <Icon name="chevron-right" size={20} strokeWidth={2.2} />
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
  label: {
    flex: 1,
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "800",
    fontSize: 15,
    textAlign: "center",
  },
  pressed: {
    backgroundColor: colors.pale,
    transform: [{ scale: 0.995 }],
  },
  disabled: {
    opacity: 0.45,
  },
});
