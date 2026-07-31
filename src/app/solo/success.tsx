import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export default function SoloSuccessScreen() {
  const router = useRouter();
  const { selectedOpportunity, calendarConnected, notificationsEnabled } = useAppContext();

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <Text style={styles.title}>No booking found</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen contentStyle={styles.screen}>
      <View style={styles.successHero}>
        <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
        <Text style={styles.title}>Every bit counts —{"\n"}thank you for giving your time.</Text>
        <Text style={styles.subtitle}>Your spot is saved and ready when you are.</Text>
        <View style={styles.mascot}><Mascot pose="together-wave" size={132} /></View>
      </View>

      <OpportunityCard opportunity={selectedOpportunity} selected onPress={() => {}} />

      <View style={styles.calendarPill}>
        <View style={styles.calendarIcon}><Text style={styles.calendarIconText}>▦</Text></View>
        <View style={styles.calendarCopy}>
          <Text style={styles.calendarTitle}>{calendarConnected ? "Added to your calendar" : "Booking saved in Doable"}</Text>
          <Text style={styles.calendarBody}>{notificationsEnabled ? "We’ll remind you before it starts." : "You can turn on reminders anytime in Settings."}</Text>
        </View>
        <Text style={styles.calendarCheck}>{calendarConnected ? "✓" : "♡"}</Text>
      </View>

      <PrimaryButton onPress={() => router.replace({ pathname: "/home" } as any)}>Find another match</PrimaryButton>
      <OutlineButton onPress={() => router.push({ pathname: "/profile" } as any)}>View my impact</OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, justifyContent: "center" },
  successHero: { alignItems: "center", gap: spacing.sm, position: "relative", paddingTop: spacing.lg },
  check: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.deep, alignItems: "center", justifyContent: "center" },
  checkText: { color: colors.white, fontSize: 28, fontWeight: "900" },
  title: { ...typography.title, textAlign: "center", fontSize: 29, lineHeight: 32 },
  subtitle: { ...typography.body, textAlign: "center", fontSize: 13 },
  mascot: { marginTop: spacing.xs, height: 125 },
  calendarPill: {
    borderRadius: radius.md,
    backgroundColor: colors.deepSoft,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.grow,
  },
  calendarIcon: { width: 38, height: 38, borderRadius: radius.sm, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  calendarIconText: { color: colors.deep, fontWeight: "900", fontSize: 18 },
  calendarCopy: { flex: 1 },
  calendarTitle: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  calendarBody: { color: colors.inkSoft, fontSize: 10, fontWeight: "600", marginTop: 2 },
  calendarCheck: { color: colors.deep, fontSize: 18, fontWeight: "900" },
});
