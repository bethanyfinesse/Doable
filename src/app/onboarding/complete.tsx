import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function OnboardingCompleteScreen() {
  const router = useRouter();
  const { skills, causes, mode, activeCrew, calendarConnected, completeOnboarding } = useAppContext();

  const finish = () => {
    completeOnboarding();
    router.replace({ pathname: "/home" } as never);
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={8} total={8} label="Personalize Doable" />
      <View style={styles.hero}>
        <Mascot pose="together-flag" size={150} />
        <Text accessibilityRole="header" style={styles.title}>You’re ready.</Text>
        <Text style={styles.subtitle}>We’ll use your time, skills, and causes to find your best ways to help.</Text>
      </View>
      <View style={styles.summary}>
        <SummaryRow label="Skills" value={skills.length ? skills.slice(0, 3).join(", ") : "Open to anything"} />
        <SummaryRow label="Causes" value={causes.length ? causes.slice(0, 3).join(", ") : "Show me where I’m needed"} />
        <SummaryRow label="Helping mode" value={mode === "crew" ? activeCrew?.name ?? "My crew" : "Just me"} />
        <SummaryRow label="Calendar" value={calendarConnected ? "Connected" : "Not connected"} />
      </View>
      <View style={styles.action}><PrimaryButton onPress={finish}>Find my first match</PrimaryButton></View>
    </AppScreen>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <View style={styles.row}><View style={styles.check}><Icon name="check" size={16} color={colors.deep} strokeWidth={2.3} /></View><View style={styles.rowCopy}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View></View>;
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { alignItems: "center", gap: spacing.sm },
  title: { ...typography.title, textAlign: "center" },
  subtitle: { ...typography.body, textAlign: "center", maxWidth: 360 },
  summary: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.md, gap: spacing.xs },
  row: { minHeight: 60, flexDirection: "row", alignItems: "center", gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.pale },
  check: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.deepSoft, alignItems: "center", justifyContent: "center" },
  rowCopy: { flex: 1 },
  label: { color: colors.gray, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.6 },
  value: { color: colors.ink, fontSize: 13, fontWeight: "800", marginTop: 3 },
  action: { marginTop: "auto" },
});
