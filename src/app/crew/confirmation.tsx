import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";
import { StatePanel } from "@/components/StatePanel";

export default function CrewConfirmationScreen() {
  const router = useRouter();
  const { selectedOpportunity, activeCrew, confirmCrewBooking } = useAppContext();

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <ScreenHeader />
        <StatePanel title="No winner selected" body="Return to the crew poll to finish the decision before sending a calendar hold." tone="purple" pose="belle-community" actionLabel="View crew poll" onAction={() => router.replace({ pathname: "/crew/voting" } as any)} />
      </AppScreen>
    );
  }

  const finish = (destination: "/home" | "/profile") => {
    confirmCrewBooking();
    router.replace({ pathname: destination } as any);
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <View style={styles.check}><Icon name="check" size={22} color={colors.white} strokeWidth={2.4} /></View>
        <View style={styles.heroCopy}>
          <Text style={styles.eyebrow}>It’s confirmed</Text>
          <Text style={styles.title}>Added to everyone’s calendar</Text>
        </View>
        <Mascot pose="dooey-big-wave" size={82} />
      </View>

      <OpportunityCard opportunity={selectedOpportunity} selected />

      <View style={styles.detailsCard}>
        <DetailRow icon="location" label="Where" value={selectedOpportunity.remote ? "Remote" : selectedOpportunity.location} />
        <DetailRow icon="group" label="Crew" value={`${activeCrew?.members.length ?? 1} people`} />
        <DetailRow icon="calendar" label="When" value="This week · Calendar hold sent" />
      </View>

      <View style={styles.calendarStatus}>
        <Icon name="calendar" size={18} color={colors.deep} />
        <Text style={styles.calendarStatusText}>Everyone received the calendar hold.</Text>
        <Icon name="check" size={18} color={colors.deep} strokeWidth={2.3} />
      </View>

      <PrimaryButton onPress={() => finish("/home")}>Back home</PrimaryButton>
      <OutlineButton onPress={() => finish("/profile")}>View crew impact</OutlineButton>
    </AppScreen>
  );
}

function DetailRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}><Icon name={icon} size={18} color={colors.belleDeep} /></View>
      <View style={styles.detailCopy}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 105, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  check: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.deep, alignItems: "center", justifyContent: "center" },
  checkText: { color: colors.white, fontSize: 22, fontWeight: "900" },
  heroCopy: { flex: 1, gap: 3 },
  eyebrow: { color: colors.deep, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title, fontSize: 27, lineHeight: 30 },
  detailsCard: { backgroundColor: colors.lavenderSoft, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.md, gap: spacing.sm },
  detailRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xs },
  detailIcon: { width: 36, height: 36, borderRadius: radius.sm, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  detailIconText: { color: colors.belleDeep, fontWeight: "900" },
  detailCopy: { flex: 1 },
  detailLabel: { color: colors.gray, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.5 },
  detailValue: { color: colors.ink, fontSize: 13, fontWeight: "800", marginTop: 2 },
  calendarStatus: { backgroundColor: colors.deepSoft, borderRadius: radius.md, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  calendarStatusIcon: { color: colors.deep, fontSize: 17, fontWeight: "900" },
  calendarStatusText: { flex: 1, color: colors.ink, fontSize: 12, fontWeight: "800" },
  calendarStatusCheck: { color: colors.deep, fontSize: 18, fontWeight: "900" },
});
