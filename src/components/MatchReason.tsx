import { StyleSheet, Text, View } from "react-native";
import { Icon, IconName } from "@/components/Icon";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface MatchReasonProps {
  reasons: { icon: IconName; text: string }[];
  tone?: "pink" | "purple" | "green" | "sun";
  title?: string;
}

const tones = {
  pink: colors.pink,
  purple: colors.lavenderSoft,
  green: colors.deepSoft,
  sun: colors.sun,
};

export function MatchReason({ reasons, tone = "sun", title = "Why it fits" }: MatchReasonProps) {
  return (
    <View style={[styles.container, { backgroundColor: tones[tone] }]}>
      <View style={styles.heading}>
        <Icon name="sparkle" size={16} strokeWidth={2.1} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.reasons}>
        {reasons.map((reason) => (
          <View key={reason.text} style={styles.reason}>
            <Icon name={reason.icon} size={14} strokeWidth={2} />
            <Text style={styles.text}>{reason.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  heading: { flexDirection: "row", alignItems: "center", gap: 6 },
  title: { fontFamily: fonts.strong, color: colors.ink, fontSize: 12, fontWeight: "900" },
  reasons: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  reason: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.62)",
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  text: { fontFamily: fonts.bold, color: colors.ink, fontSize: 10, fontWeight: "800" },
});
