import { useRef, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { InlineAlert } from "@/components/InlineAlert";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";
import { StatePanel } from "@/components/StatePanel";

export default function SoloConfirmScreen() {
  const router = useRouter();
  const { selectedOpportunity, confirmSoloBooking } = useAppContext();
  const [calendar, setCalendar] = useState(true);
  const [reminder, setReminder] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submitted = useRef(false);

  const confirm = async () => {
    if (submitted.current || submitting) return;
    submitted.current = true;
    setSubmitting(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      confirmSoloBooking();
      router.replace({ pathname: "/solo/success" } as never);
    } catch {
      submitted.current = false;
      setSubmitting(false);
      setError("We couldn’t save your booking. Your spot has not been taken - try again.");
    }
  };

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <ScreenHeader />
        <StatePanel title="Choose a task first" body="Your filters are still saved. Pick one of your matches, then come back to confirm it." tone="pink" pose="dooey-stopwatch" actionLabel="See my matches" onAction={() => router.replace({ pathname: "/solo/matches" } as any)} />
      </AppScreen>
    );
  }

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.headingRow}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>One last look</Text>
          <Text style={styles.title}>One last look.</Text>
          <Text style={styles.subtitle}>Your spot is only saved after you confirm.</Text>
        </View>
        <Mascot pose="dooey-sticker" size={86} />
      </View>

      <OpportunityCard opportunity={selectedOpportunity} selected />

      <View style={styles.optionsCard}>
        <ToggleRow
          icon="calendar"
          title="Add to calendar"
          subtitle="Get a reminder on your next free day."
          value={calendar}
          onValueChange={setCalendar}
        />
        <View style={styles.divider} />
        <ToggleRow
          icon="notification"
          title="Send me a reminder"
          subtitle="We’ll nudge you before it starts."
          value={reminder}
          onValueChange={setReminder}
        />
      </View>

      {error ? <InlineAlert title="Booking not saved" tone="error">{error}</InlineAlert> : null}
      <PrimaryButton loading={submitting} disabled={submitting} onPress={confirm}>
        Confirm my spot
      </PrimaryButton>
      <Text style={styles.note}>Instant booking. You’re all set as soon as you confirm.</Text>
    </AppScreen>
  );
}

function ToggleRow({
  icon,
  title,
  subtitle,
  value,
  onValueChange,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleIcon}><Icon name={icon} size={20} color={colors.deep} /></View>
      <View style={styles.toggleCopy}>
        <Text style={styles.toggleTitle}>{title}</Text>
        <Text style={styles.toggleSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.grayLight, true: colors.grow }}
        thumbColor={value ? colors.deep : colors.white}
        ios_backgroundColor={colors.grayLight}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  headingRow: { minHeight: 115, flexDirection: "row", alignItems: "flex-end" },
  headingCopy: { flex: 1, gap: spacing.xs },
  eyebrow: { color: colors.dooey, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.8 },
  title: { ...typography.title },
  subtitle: { ...typography.body, fontSize: 13, lineHeight: 18 },
  optionsCard: {
    backgroundColor: colors.deepSoft,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.md,
  },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xs },
  toggleIcon: { width: 38, height: 38, borderRadius: radius.sm, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  toggleIconText: { color: colors.belleDeep, fontWeight: "900", fontSize: 17 },
  toggleCopy: { flex: 1 },
  toggleTitle: { color: colors.ink, fontSize: 14, fontWeight: "900" },
  toggleSubtitle: { color: colors.gray, fontSize: 10, lineHeight: 14, fontWeight: "600", marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.grayLight, marginVertical: spacing.xs },
  note: { color: colors.gray, fontSize: 10, textAlign: "center", fontWeight: "700" },
});
