import { View, StyleSheet, Pressable, Text } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface TimingSelectorProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
}

export function TimingSelector<T extends string>({
  options,
  selected,
  onSelect,
}: TimingSelectorProps<T>) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const active = option === selected;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[styles.chip, active && styles.active]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>
              {option.replace("-", " ")}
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
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    backgroundColor: colors.white,
  },
  active: {
    backgroundColor: colors.belle,
  },
  label: {
    color: colors.ink,
    fontWeight: "700",
  },
  activeLabel: {
    color: colors.white,
  },
});
