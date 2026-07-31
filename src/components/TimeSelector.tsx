import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface TimeSelectorProps {
  selection: number;
  onSelect: (value: number) => void;
  showLabel?: boolean;
}

const options = [
  { value: 15, top: "15", bottom: "min" },
  { value: 30, top: "30", bottom: "min" },
  { value: 60, top: "1", bottom: "hour" },
  { value: 240, top: "Half", bottom: "day" },
  { value: 90, top: "Custom", bottom: "time" },
];

export function TimeSelector({ selection, onSelect, showLabel = true }: TimeSelectorProps) {
  return (
    <View style={styles.wrapper}>
      {showLabel ? <Text style={styles.heading}>How much time do you have?</Text> : null}
      <View style={styles.container}>
        <View style={styles.track} />
        {options.map((option) => {
          const selected = selection === option.value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => onSelect(option.value)}
              style={({ pressed }) => [
                styles.option,
                selected && styles.selected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.topLabel, option.value === 90 && styles.customLabel]}>{option.top}</Text>
              <Text style={styles.bottomLabel}>{option.bottom}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  heading: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 15,
  },
  container: {
    position: "relative",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  track: {
    position: "absolute",
    left: 26,
    right: 26,
    top: 29,
    height: 2,
    backgroundColor: colors.grayLight,
  },
  option: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.grayLight,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    backgroundColor: colors.action,
    borderColor: colors.ink,
    borderWidth: 2,
    transform: [{ scale: 1.06 }],
  },
  pressed: {
    opacity: 0.7,
  },
  topLabel: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 15,
    lineHeight: 16,
    fontWeight: "900",
  },
  customLabel: {
    fontSize: 10,
  },
  bottomLabel: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontSize: 9,
    lineHeight: 11,
    fontWeight: "800",
  },
});
