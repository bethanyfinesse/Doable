import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Card } from "@/components/Card";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function NotificationsScreen() {
  const router = useRouter();
  const { setNotificationsEnabled } = useAppContext();

  const finish = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    router.push({ pathname: "/onboarding/location" } as never);
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={6} total={8} label="Personalize Doable" />
      <View style={styles.hero}>
        <View style={styles.copy}><SectionTitle title="Stay in the loop" subtitle="Choose whether Doable can remind you about bookings and crew votes. You can change this anytime." /></View>
        <Mascot pose="dooey-wave" size={100} />
      </View>
      <Card tone="pink" outlined style={styles.card}>
        <View style={styles.bell}><Icon name="notification" size={25} strokeWidth={2} /></View>
        <Text style={styles.cardTitle}>Only useful reminders</Text>
        <Text style={styles.cardBody}>We’ll use notifications for booking reminders, schedule changes, and crew polls - never guilt or streak pressure.</Text>
        <View style={styles.example}><Text style={styles.exampleLabel}>EXAMPLE</Text><Text style={styles.exampleText}>Your crew poll closes in 2 hours. Two votes are still open.</Text></View>
      </Card>
      <View style={styles.actions}>
        <PrimaryButton onPress={() => finish(true)}>Allow notifications</PrimaryButton>
        <OutlineButton onPress={() => finish(false)}>Not now</OutlineButton>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 145, flexDirection: "row", alignItems: "flex-end" },
  copy: { flex: 1 },
  card: { gap: spacing.sm },
  bell: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  bellText: { color: colors.ink, fontSize: 24 },
  cardTitle: { color: colors.ink, fontSize: 18, fontWeight: "900" },
  cardBody: { color: colors.inkSoft, fontSize: 13, lineHeight: 19, fontWeight: "600" },
  example: { backgroundColor: colors.white, borderRadius: radius.md, padding: spacing.md, gap: 4 },
  exampleLabel: { color: colors.gray, fontSize: 9, fontWeight: "900", letterSpacing: 0.8 },
  exampleText: { color: colors.ink, fontSize: 12, lineHeight: 17, fontWeight: "700" },
  actions: { marginTop: "auto", gap: spacing.sm },
});
