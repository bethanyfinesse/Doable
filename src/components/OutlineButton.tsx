import { ReactNode } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, control, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface OutlineButtonProps {
  children: ReactNode;
  onPress: () => void;
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
}

export function OutlineButton({ children, onPress, icon, disabled = false, loading = false }: OutlineButtonProps) {
  const unavailable = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && !unavailable && styles.pressed, unavailable && styles.disabled]}
    >
      {icon ? (
        <View style={styles.iconBubble}>
          <Icon name={icon} size={17} />
        </View>
      ) : null}
      <Text style={styles.label}>{children}</Text>
      {loading ? <ActivityIndicator color={colors.ink} size="small" /> : <Icon name="chevron-right" size={20} strokeWidth={2.2} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: control.buttonHeight,
    borderWidth: border.default,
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
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
  },
  disabled: {
    opacity: interaction.disabledOpacity,
  },
});
