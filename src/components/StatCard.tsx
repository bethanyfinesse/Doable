import { StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface StatCardProps {
  label: string;
  value: string;
  icon?: IconName;
  tone?: "pink" | "purple" | "green" | "sun";
}

const tones = {
  pink: colors.pink,
  purple: colors.lavenderSoft,
  green: colors.deepSoft,
  sun: "#FFF5C7",
};

export function StatCard({ label, value, icon = "sparkle", tone = "purple" }: StatCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: tones[tone] }]}>
      <View style={styles.iconBubble}><Icon name={icon} size={18} strokeWidth={2} /></View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1.2,
    borderColor: colors.grayLight,
    padding: spacing.md,
    flex: 1,
    minHeight: 128,
    justifyContent: "space-between",
  },
  iconBubble: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
    fontWeight: "900",
    color: colors.ink,
    letterSpacing: -1,
  },
  label: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontWeight: "800",
    fontSize: 12,
  },
});
