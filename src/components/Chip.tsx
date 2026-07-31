import { Pressable, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
}

export function Chip({ label, selected = false, onPress }: ChipProps) {
  return (
    <Pressable
      style={[styles.chip, selected ? styles.selected : styles.unselected]}
      onPress={onPress}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  selected: {
    backgroundColor: colors.dooey,
  },
  unselected: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  label: {
    color: colors.ink,
    fontWeight: "700",
  },
  selectedLabel: {
    color: colors.white,
  },
});
