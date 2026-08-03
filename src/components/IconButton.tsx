import { Pressable, StyleSheet } from "react-native";
import { Icon, IconName } from "@/components/Icon";
import { colors, control, interaction, radius } from "@/theme/tokens";

interface IconButtonProps {
  icon: IconName;
  accessibilityLabel: string;
  onPress: () => void;
  tone?: "plain" | "pink" | "lavender" | "danger";
  disabled?: boolean;
}

const tones = {
  plain: colors.white,
  pink: colors.action,
  lavender: colors.lavenderSoft,
  danger: colors.blush,
};

export function IconButton({ icon, accessibilityLabel, onPress, tone = "plain", disabled = false }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: tones[tone] },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Icon name={icon} size={control.icon} color={tone === "danger" ? colors.red : colors.ink} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: control.iconButton,
    height: control.iconButton,
    borderRadius: radius.pill,
    borderWidth: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  disabled: { opacity: interaction.disabledOpacity },
});
