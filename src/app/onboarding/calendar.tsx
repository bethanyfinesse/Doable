import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

const privacyPoints: [IconName, string][] = [
  ["clock", "See your general free time"],
  ["check", "You approve every booking"],
  ["share", "Disconnect whenever you want"],
];

export default function CalendarScreen() {
  const router = useRouter();
  const { setTiming, setCalendarConnected } = useAppContext();

  const finish = (connected: boolean) => {
    setCalendarConnected(connected);
    if (connected) setTiming("this-week");
    router.push({ pathname: "/onboarding/notifications" } as never);
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={5} total={8} label="Personalize Doable" />
      <View style={styles.hero}>
        <View style={styles.copy}><SectionTitle title="Connect your calendar" subtitle="Better timing, fewer back-and-forth messages. This step is optional." /></View>
        <Mascot pose="dooey-stopwatch" size={103} />
      </View>
      <View style={styles.calendarCard}>
        <View style={styles.calendarTop}>
          <View style={styles.calendarIcon}><Icon name="calendar" size={28} color={colors.deep} strokeWidth={2} /></View>
          <View>
            <Text style={styles.calendarTitle}>Your availability stays yours</Text>
            <Text style={styles.calendarBody}>Doable only uses open time to improve matches.</Text>
          </View>
        </View>
        <View style={styles.points}>
          {privacyPoints.map(([icon, label]) => (
            <View key={label} style={styles.pointRow}>
              <View style={styles.pointIcon}><Icon name={icon} size={16} color={colors.deep} strokeWidth={2} /></View>
              <Text style={styles.pointLabel}>{label}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.actions}>
        <PrimaryButton onPress={() => finish(true)}>Connect calendar</PrimaryButton>
        <OutlineButton onPress={() => finish(false)}>I’ll do this later</OutlineButton>
      </View>
      <View style={styles.securityRow}><Icon name="lock" size={12} color={colors.gray} /><Text style={styles.security}>Your calendar details are private and secure.</Text></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 140, flexDirection: "row", alignItems: "flex-end" },
  copy: { flex: 1 },
  calendarCard: {
    backgroundColor: colors.deepSoft,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  calendarTop: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  calendarIcon: {
    width: 58,
    height: 58,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  calendarTitle: { color: colors.ink, fontSize: 16, fontWeight: "900" },
  calendarBody: { color: colors.inkSoft, fontSize: 12, lineHeight: 17, fontWeight: "600", maxWidth: 240, marginTop: 3 },
  points: { gap: spacing.sm },
  pointRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  pointIcon: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  pointLabel: { color: colors.ink, fontWeight: "800", fontSize: 13 },
  actions: { marginTop: "auto", gap: spacing.sm },
  security: { color: colors.gray, fontSize: 10, fontWeight: "700", textAlign: "center" },
  securityRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 },
});
