import { ReactNode } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, shadow, spacing } from "@/theme/tokens";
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
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        small && styles.small,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.ink} />
      ) : (
        <>
          <Text style={[styles.label, small && styles.smallLabel]}>{children}</Text>
          <View style={[styles.arrow, small && styles.smallArrow]}>
            <Icon name={icon} size={small ? 19 : 22} strokeWidth={2.2} />
          </View>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 58,
    backgroundColor: colors.action,
    borderRadius: radius.pill,
    borderWidth: 2,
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
    minHeight: 46,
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
    shadowOpacity: 0.05,
  },
  disabled: {
    opacity: 0.48,
  },
});
