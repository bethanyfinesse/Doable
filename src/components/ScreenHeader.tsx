import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Wordmark } from "@/components/Wordmark";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface ScreenHeaderProps {
  back?: boolean;
  onBack?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
}

export function ScreenHeader({ back = true, onBack, rightLabel, onRightPress }: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {back ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={10}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            onPress={onBack ?? (() => router.back())}
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
        ) : null}
      </View>
      <Wordmark size="small" centered />
      <View style={[styles.side, styles.rightSide]}>
        {rightLabel ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={10}
            style={({ pressed }) => [styles.textButton, pressed && styles.pressed]}
            onPress={onRightPress}
          >
            <Text style={styles.rightLabel}>{rightLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.xs,
  },
  side: {
    width: 72,
    alignItems: "flex-start",
  },
  rightSide: {
    alignItems: "flex-end",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.ink,
  },
  backIcon: {
    color: colors.ink,
    fontSize: 32,
    lineHeight: 34,
    fontWeight: "500",
    marginTop: -2,
  },
  textButton: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.xs,
  },
  rightLabel: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "800",
    fontSize: 14,
  },
  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.98 }],
  },
});
