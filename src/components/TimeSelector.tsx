import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

interface TimeSelectorProps {
  selection: number;
  onSelect: (value: number) => void;
  showLabel?: boolean;
  onCustomPress?: () => void;
}

const options = [
  { value: 15, top: "15", bottom: "min" },
  { value: 30, top: "30", bottom: "min" },
  { value: 60, top: "1", bottom: "hour" },
  { value: 240, top: "Half", bottom: "day" },
  { value: 90, top: "Custom", bottom: "time" },
];

export function TimeSelector({ selection, onSelect, showLabel = true, onCustomPress }: TimeSelectorProps) {
  return (
    <View style={styles.wrapper}>
      {showLabel ? <Text style={styles.heading}>How much time do you have?</Text> : null}
      <View style={styles.container}>
        <View style={styles.track} />
        {options.map((option) => {
          const selected = option.value === 90 ? ![15, 30, 60, 240].includes(selection) : selection === option.value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => option.value === 90 && onCustomPress ? onCustomPress() : onSelect(option.value)}
              style={({ pressed }) => [
                styles.option,
                selected && styles.selected,
                pressed && styles.pressed,
              ]}
            >
              {selected ? <View style={styles.check}><Icon name="check" size={11} color={colors.white} strokeWidth={2.5} /></View> : null}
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
    gap: 3,
    alignItems: "center",
  },
  track: {
    position: "absolute",
    left: 26,
    right: 26,
    top: "50%",
    height: 2,
    backgroundColor: colors.grayLight,
  },
  option: {
    flex: 1,
    minWidth: 0,
    maxWidth: 58,
    aspectRatio: 1,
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
  check: { position: "absolute", top: 2, right: 2, width: 17, height: 17, borderRadius: 9, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center" },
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
