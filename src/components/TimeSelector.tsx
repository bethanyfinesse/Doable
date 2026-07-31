import { View, Text, StyleSheet, Pressable } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface TimeSelectorProps {
  selection: number;
  onSelect: (value: number) => void;
}

const options = [15, 30, 60, 120];

export function TimeSelector({ selection, onSelect }: TimeSelectorProps) {
  return (
    <View style={styles.container}>
      {options.map((value) => {
        const selected = selection === value;
        return (
          <Pressable
            key={value}
            style={[styles.option, selected && styles.selected]}
            onPress={() => onSelect(value)}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {value === 120 ? "2 hrs" : `${value} min`}
            </Text>
          </Pressable>
        );
      })}
      <Pressable style={styles.option} onPress={() => onSelect(240)}>
        <Text style={styles.label}>Half day</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  option: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  selected: {
    backgroundColor: colors.dooey,
  },
  label: {
    fontWeight: "700",
    color: colors.ink,
  },
  selectedLabel: {
    color: colors.white,
  },
});
