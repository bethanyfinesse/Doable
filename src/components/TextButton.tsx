import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Icon, IconName } from "@/components/Icon";
import { colors, control, fonts, interaction, spacing } from "@/theme/tokens";

interface TextButtonProps {
  children: ReactNode;
  onPress: () => void;
  icon?: IconName;
  tone?: "default" | "muted" | "danger" | "inverse";
  disabled?: boolean;
  centered?: boolean;
}

const toneColors = {
  default: colors.ink,
  muted: colors.inkSoft,
  danger: colors.red,
  inverse: colors.white,
};

export function TextButton({ children, onPress, icon, tone = "default", disabled = false, centered = true }: TextButtonProps) {
  const color = toneColors[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, centered && styles.centered, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <View style={styles.content}>
        <Text style={[styles.label, { color }]}>{children}</Text>
        {icon ? <Icon name={icon} size={16} color={color} strokeWidth={2.1} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: control.minTouch, justifyContent: "center", paddingHorizontal: spacing.xs },
  centered: { alignItems: "center" },
  content: { flexDirection: "row", alignItems: "center", gap: spacing.xxs },
  label: { fontFamily: fonts.strong, fontSize: 12, lineHeight: 16, fontWeight: "900", textDecorationLine: "underline" },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  disabled: { opacity: interaction.disabledOpacity },
});
