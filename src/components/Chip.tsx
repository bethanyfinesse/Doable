import { Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  icon?: IconName;
  compact?: boolean;
}

const iconByLabel: Record<string, IconName> = {
  Tutoring: "tutoring", Organizing: "organizing", Design: "design", Tech: "tech",
  Driving: "driving", Cooking: "cooking", Cleanup: "cleanup", "Just time": "just-time",
  Kids: "kids", Hunger: "hunger", Seniors: "seniors", Animals: "animals",
  Environment: "environment", Community: "community", Faith: "faith", Education: "education", "Mental health": "mental-health",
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
          <Icon name={displayedIcon} size={compact ? 15 : 17} strokeWidth={1.8} />
        </View>
      ) : null}
      <Text style={[styles.label, compact && styles.compactLabel]}>{label}</Text>
      {selected ? <Icon name="check" size={14} color={colors.deep} strokeWidth={2.4} /> : null}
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
    borderWidth: border.default,
    borderColor: colors.ink,
  },
  compact: {
    minHeight: 34,
    paddingVertical: 4,
    paddingHorizontal: spacing.xs,
    borderWidth: border.default,
    gap: 5,
  },
  selected: {
    backgroundColor: colors.sun,
    borderWidth: border.selected,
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
  label: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800",
  },
  compactLabel: {
    fontSize: 12,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
  },
});
