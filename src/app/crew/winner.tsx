import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export default function CrewWinnerScreen() {
  const router = useRouter();
  const { poll, setSelectedOpportunity, activeCrew } = useAppContext();
  const winnerId = poll?.winnerId ?? "pack-food";
  const winner = getOpportunityById(winnerId);

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <View style={styles.confettiRow}><Text style={styles.confetti}>✦</Text><Text style={styles.confetti}>●</Text><Text style={styles.confetti}>⌁</Text></View>
        <Text style={styles.eyebrow}>Poll complete</Text>
        <Text style={styles.title}>We have a winner!</Text>
        <Text style={styles.subtitle}>{activeCrew?.name ?? "Your crew"} picked the option with the most votes.</Text>
        <View style={styles.mascot}><Mascot pose="together-wave" size={140} /></View>
      </View>

      {winner ? <OpportunityCard opportunity={winner} best selected onPress={() => {}} /> : null}

      <View style={styles.autoConfirm}>
        <View style={styles.autoIcon}><Text style={styles.autoIconText}>✓</Text></View>
        <View style={styles.autoCopy}>
          <Text style={styles.autoTitle}>Auto-confirmed for your crew</Text>
          <Text style={styles.autoBody}>A calendar hold is ready for everyone.</Text>
        </View>
      </View>

      <PrimaryButton
        onPress={() => {
          if (winner) {
            setSelectedOpportunity(winner);
            router.push({ pathname: "/crew/confirmation" } as any);
          }
        }}
      >
        View crew details
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, justifyContent: "center" },
  hero: { alignItems: "center", gap: spacing.xs },
  confettiRow: { flexDirection: "row", gap: spacing.xl },
  confetti: { color: colors.action, fontSize: 22, fontWeight: "900" },
  eyebrow: { color: colors.deep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title, textAlign: "center" },
  subtitle: { ...typography.body, textAlign: "center", fontSize: 13 },
  mascot: { height: 135, marginTop: spacing.xs },
  autoConfirm: {
    backgroundColor: colors.deepSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  autoIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.deep, alignItems: "center", justifyContent: "center" },
  autoIconText: { color: colors.white, fontSize: 18, fontWeight: "900" },
  autoCopy: { flex: 1 },
  autoTitle: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  autoBody: { color: colors.inkSoft, fontSize: 10, fontWeight: "600", marginTop: 2 },
});
