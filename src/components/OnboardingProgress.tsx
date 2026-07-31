import { StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface OnboardingProgressProps {
  step: number;
  total?: number;
  label?: string;
}

export function OnboardingProgress({ step, total = 5, label = "Set up your match" }: OnboardingProgressProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.copyRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.count}>{step} of {total}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.min(100, (step / total) * 100)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  copyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontSize: 11,
    fontWeight: "800",
  },
  count: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 11,
    fontWeight: "900",
  },
  track: {
    height: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.pale,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.belle,
  },
});
