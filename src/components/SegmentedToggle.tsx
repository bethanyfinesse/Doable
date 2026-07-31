import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface SegmentedToggleProps {
  options: { label: string; value: string; icon?: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function SegmentedToggle({ options, value, onChange }: SegmentedToggleProps) {
  return (
    <View style={styles.container} accessibilityRole="tablist">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={({ pressed }) => [
              styles.option,
              selected && styles.selected,
              pressed && styles.pressed,
            ]}
            onPress={() => onChange(option.value)}
          >
            <Text style={styles.icon}>{option.icon ?? (option.value === "solo" ? "●" : "●●")}</Text>
            <Text style={styles.label}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: 3,
  },
  option: {
    flex: 1,
    minHeight: 42,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.xs,
  },
  selected: {
    backgroundColor: colors.action,
  },
  label: {
    fontFamily: fonts.strong,
    fontWeight: "900",
    color: colors.ink,
    fontSize: 14,
  },
  icon: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 11,
    fontWeight: "900",
  },
  pressed: {
    opacity: 0.7,
  },
});
