import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.lg,
    flex: 1,
    marginRight: spacing.sm,
  },
  value: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.ink,
  },
  label: {
    marginTop: spacing.sm,
    color: colors.gray,
    fontWeight: "700",
  },
});
