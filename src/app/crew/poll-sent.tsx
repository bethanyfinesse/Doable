import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

const nextSteps = [
  ["1", "Crew members vote from the app or notification."],
  ["2", "The poll closes when everyone votes or after 24 hours."],
  ["3", "You review the winner before a calendar hold is sent."],
];

export default function CrewPollSentScreen() {
  const router = useRouter();
  const { activeCrew } = useAppContext();

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Sent to {activeCrew?.members.length ?? 5} members</Text>
        <Text style={styles.title}>It’s with{`\n`}your crew.</Text>
        <Text style={styles.subtitle}>Your crew can vote on the top three options without starting another group chat.</Text>
        <View style={styles.mascot}><Mascot pose="together-flag" size={155} /></View>
      </View>

      <View style={styles.stepsCard}>
        <Text style={styles.stepsTitle}>What happens next?</Text>
        {nextSteps.map(([number, label]) => (
          <View key={number} style={styles.stepRow}>
            <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{number}</Text></View>
            <Text style={styles.stepText}>{label}</Text>
          </View>
        ))}
      </View>

      <PrimaryButton onPress={() => router.push({ pathname: "/crew/voting" } as any)}>View crew poll</PrimaryButton>
      <Text style={styles.note}>We’ll notify you as soon as the winner is ready.</Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, justifyContent: "center" },
  hero: { alignItems: "center", gap: spacing.sm, paddingTop: spacing.md },
  eyebrow: { color: colors.belleDeep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title, textAlign: "center" },
  subtitle: { ...typography.body, textAlign: "center", fontSize: 13, lineHeight: 19, maxWidth: 350 },
  mascot: { height: 150, marginTop: spacing.xs },
  stepsCard: {
    backgroundColor: colors.lavenderSoft,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.lg,
    gap: spacing.md,
  },
  stepsTitle: { color: colors.ink, fontSize: 17, fontWeight: "900" },
  stepRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  stepNumber: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.sun, borderWidth: 1, borderColor: colors.ink, alignItems: "center", justifyContent: "center" },
  stepNumberText: { color: colors.belleDeep, fontSize: 12, fontWeight: "900" },
  stepText: { flex: 1, color: colors.inkSoft, fontSize: 12, lineHeight: 17, fontWeight: "700" },
  note: { color: colors.gray, fontSize: 10, fontWeight: "700", textAlign: "center" },
});
