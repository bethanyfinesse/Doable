import { ReactNode } from "react";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, control, fonts, interaction, radius, shadow, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface PrimaryButtonProps {
  children: ReactNode;
  onPress: () => void;
  small?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: IconName;
}

export function PrimaryButton({
  children,
  onPress,
  small = false,
  disabled = false,
  loading = false,
  icon = "arrow-right",
}: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        small && styles.small,
        pressed && !disabled && !loading && styles.pressed,
        (disabled || loading) && styles.disabled,
      ]}
    >
      <Text style={[styles.label, small && styles.smallLabel]}>{children}</Text>
      <View style={[styles.arrow, small && styles.smallArrow]}>
        {loading ? <ActivityIndicator color={colors.ink} size="small" /> : <Icon name={icon} size={small ? 19 : 22} strokeWidth={2.2} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: control.buttonHeight,
    backgroundColor: colors.action,
    borderRadius: radius.pill,
    borderWidth: border.selected,
    borderColor: colors.ink,
    paddingLeft: spacing.lg,
    paddingRight: spacing.md,
    paddingVertical: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    ...shadow.button,
  },
  small: {
    minHeight: control.minTouch,
    paddingLeft: spacing.md,
  },
  label: {
    flex: 1,
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 17,
    textAlign: "center",
    marginLeft: 28,
  },
  smallLabel: {
    fontSize: 14,
    marginLeft: 28,
  },
  arrow: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.transparent,
    alignItems: "center",
    justifyContent: "center",
  },
  smallArrow: {
    width: 24,
    height: 24,
  },
  pressed: {
    backgroundColor: colors.actionPressed,
    transform: [{ translateY: 1 }, { scale: 0.995 }],
    ...Platform.select({ web: { boxShadow: `0 2px 0 ${colors.ink}` }, default: { shadowOpacity: 0.05 } }),
  },
  disabled: {
    backgroundColor: colors.grayLight,
    opacity: interaction.disabledOpacity,
    ...Platform.select({ web: { boxShadow: "none" }, default: { shadowOpacity: 0 } }),
    transform: [{ translateY: 3 }],
  },
});
