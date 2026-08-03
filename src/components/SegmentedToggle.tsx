import { Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, interaction, fonts, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface SegmentedToggleProps {
  options: { label: string; value: string; icon?: IconName }[];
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
            <Icon name={option.icon ?? (option.value === "solo" ? "user" : "group")} size={17} strokeWidth={2.1} />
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
    borderWidth: border.default,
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
    borderWidth: border.selected,
    borderColor: colors.ink,
  },
  label: {
    fontFamily: fonts.strong,
    fontWeight: "900",
    color: colors.ink,
    fontSize: 14,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
  },
});
