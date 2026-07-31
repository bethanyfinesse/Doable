import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  icon?: string;
  compact?: boolean;
}

const iconByLabel: Record<string, string> = {
  Tutoring: "📚",
  Organizing: "✓",
  Design: "✎",
  Tech: "⌘",
  Driving: "🚗",
  Cooking: "🍳",
  Cleanup: "🧹",
  "Just time": "◷",
  Kids: "☀",
  Hunger: "🍎",
  Seniors: "♥",
  Animals: "🐾",
  Environment: "♧",
  Community: "●",
  Faith: "✦",
  Education: "✎",
  "Mental health": "☁",
};

export function Chip({ label, selected = false, onPress, icon, compact = false }: ChipProps) {
  const displayedIcon = icon ?? iconByLabel[label];

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        compact && styles.compact,
        selected ? styles.selected : styles.unselected,
        pressed && styles.pressed,
      ]}
    >
      {displayedIcon ? (
        <View style={[styles.iconBubble, selected && styles.iconBubbleSelected]}>
          <Text style={styles.icon}>{displayedIcon}</Text>
        </View>
      ) : null}
      <Text style={[styles.label, compact && styles.compactLabel]}>{label}</Text>
      {selected ? <Text style={styles.check}>✓</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 46,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderWidth: 1.5,
    borderColor: colors.ink,
  },
  compact: {
    minHeight: 34,
    paddingVertical: 4,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    gap: 5,
  },
  selected: {
    backgroundColor: colors.sun,
  },
  unselected: {
    backgroundColor: colors.white,
  },
  iconBubble: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.pale,
  },
  iconBubbleSelected: {
    backgroundColor: colors.white,
  },
  icon: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900",
  },
  label: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800",
  },
  compactLabel: {
    fontSize: 12,
  },
  check: {
    fontFamily: fonts.display,
    color: colors.deep,
    fontSize: 13,
    fontWeight: "900",
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.98 }],
  },
});
