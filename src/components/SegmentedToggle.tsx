import { View, Pressable, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface SegmentedToggleProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function SegmentedToggle({
  options,
  value,
  onChange,
}: SegmentedToggleProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            style={[
              styles.option,
              selected ? styles.selected : styles.unselected,
            ]}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.pale,
    borderRadius: radius.pill,
    overflow: "hidden",
  },
  option: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: "center",
  },
  selected: {
    backgroundColor: colors.ink,
  },
  unselected: {
    backgroundColor: "transparent",
  },
  label: {
    fontWeight: "700",
    color: colors.ink,
  },
  selectedLabel: {
    color: colors.white,
  },
});
