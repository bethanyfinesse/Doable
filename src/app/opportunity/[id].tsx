import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { border, colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";
import { MatchReason } from "@/components/MatchReason";
import { StatePanel } from "@/components/StatePanel";
import { formatDuration } from "@/utils/formatters";

const essentialRows = [
  { key: "location", icon: "location" as IconName, label: "Where" },
  { key: "who", icon: "user" as IconName, label: "Who it helps" },
  { key: "duration", icon: "duration" as IconName, label: "Duration" },
  { key: "dateTime", icon: "calendar" as IconName, label: "When" },
] as const;

const planningRows = [
  { key: "instructions", icon: "custom-date" as IconName, label: "What you’ll do" },
  { key: "accessibility", icon: "accessibility" as IconName, label: "Accessibility" },
  { key: "bring", icon: "plus" as IconName, label: "What to bring" },
  { key: "contact", icon: "info" as IconName, label: "Help and contact" },
] as const;

export default function OpportunityDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { setSelectedOpportunity, mode } = useAppContext();
  const opportunity = typeof id === "string" ? getOpportunityById(id) : null;

  if (!opportunity) {
    return (
      <AppScreen>
        <ScreenHeader />
        <StatePanel title="This opportunity moved" body="It may have filled or changed. Your preferences are saved, so you can choose another match." tone="pink" pose="dooey-stopwatch" actionLabel="See current matches" onAction={() => router.replace({ pathname: mode === "solo" ? "/solo/matches" : "/crew/matches" } as any)} />
      </AppScreen>
    );
  }

  const values = {
    location: opportunity.remote ? "Remote" : opportunity.location,
    who: opportunity.whoItHelps,
    duration: formatDuration(opportunity.durationMinutes),
    instructions: opportunity.instructions,
    dateTime: opportunity.dateTime ?? "A specific time is confirmed before booking.",
    accessibility: opportunity.accessibilityInfo ?? "Contact the organization for accommodations. Doable can help you ask.",
    bring: opportunity.whatToBring ?? "Comfortable clothing and anything listed in your confirmation.",
    contact: opportunity.contactInfo ?? `${opportunity.organization} volunteer coordinator · Reply through your booking`,
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OpportunityCard opportunity={opportunity} best matchLabel={`Matched for ${opportunity.skill === "Just time" ? "your available time" : opportunity.skill.toLowerCase()} and ${opportunity.cause.toLowerCase()}`} />

      <MatchReason
        reasons={[
          { icon: "duration", text: `${formatDuration(opportunity.durationMinutes)} commitment` },
          { icon: opportunity.skill === "Just time" ? "user" : "sparkle", text: opportunity.skill === "Just time" ? "Anyone can help" : `Uses ${opportunity.skill}` },
          { icon: "heart", text: `Supports ${opportunity.cause}` },
        ]}
      />

      <View style={styles.aboutBand}>
        <Text style={styles.sectionTitle}>What your time will do</Text>
        <Text style={styles.description}>{opportunity.description}</Text>
        <Text style={styles.impactStatement}>Your time supports {opportunity.whoItHelps.toLowerCase()} through {opportunity.organization}.</Text>
      </View>

      <View style={styles.commitmentBand}>
        <View style={styles.commitmentHeading}>
          <View>
            <Text style={styles.commitmentEyebrow}>The commitment</Text>
            <Text style={styles.sectionTitle}>Know before you go</Text>
          </View>
          <View style={styles.durationStamp}><Icon name="duration" size={19} /><Text style={styles.durationStampText}>{formatDuration(opportunity.durationMinutes)}</Text></View>
        </View>
        <DetailGroup title="The essentials" rows={essentialRows} values={values} />
        <DetailGroup title="Your plan" rows={planningRows} values={values} />
        <View style={styles.policyNote}>
          <Icon name="info" size={18} color={colors.belleDeep} />
          <View style={styles.policyCopy}>
            <Text style={styles.policyTitle}>Good to know</Text>
            <Text style={styles.policyText}>{opportunity.organizationInfo ?? `${opportunity.organization} coordinates this opportunity and provides instructions before it begins.`}</Text>
            <Text style={styles.policyText}>{opportunity.cancellationPolicy ?? "Plans change. Cancel from your profile as early as you can so the organization can reopen your spot."}</Text>
          </View>
        </View>
      </View>

      <View style={styles.reassurance}>
        <Icon name="check" size={18} color={colors.deep} strokeWidth={2.3} />
        <Text style={styles.reassuranceText}>Instant booking. You can update your plans from your profile.</Text>
      </View>

      <PrimaryButton
        onPress={() => {
          setSelectedOpportunity(opportunity);
          router.push({ pathname: mode === "solo" ? "/solo/confirm" : "/crew/matches" } as any);
        }}
      >
        {mode === "solo" ? "Continue to confirmation" : "Use for crew poll"}
      </PrimaryButton>
    </AppScreen>
  );
}

type DetailRow = (typeof essentialRows)[number] | (typeof planningRows)[number];

function DetailGroup({ title, rows, values }: { title: string; rows: readonly DetailRow[]; values: Record<DetailRow["key"], string> }) {
  return (
    <View style={styles.detailGroup}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.rows}>
        {rows.map((row, index) => (
          <View key={row.key} style={[styles.detailRow, index === 0 && styles.firstDetailRow]}>
            <View style={styles.detailIcon}><Icon name={row.icon} size={18} color={colors.belleDeep} /></View>
            <View style={styles.detailCopy}>
              <Text style={styles.detailLabel}>{row.label}</Text>
              <Text style={styles.detailValue}>{values[row.key]}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  title: { ...typography.title },
  aboutBand: { gap: spacing.sm, backgroundColor: colors.deepSoft, borderRadius: radius.lg, padding: spacing.lg },
  commitmentBand: { gap: spacing.md, backgroundColor: colors.lavenderSoft, borderRadius: radius.lg, padding: spacing.lg },
  commitmentHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  commitmentEyebrow: { color: colors.belleDeep, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.6 },
  durationStamp: { minHeight: 44, borderRadius: radius.pill, backgroundColor: colors.sun, paddingHorizontal: spacing.sm, flexDirection: "row", alignItems: "center", gap: 5 },
  durationStampText: { color: colors.ink, fontSize: 10, fontWeight: "900" },
  sectionTitle: { color: colors.ink, fontSize: 20, fontWeight: "900" },
  description: { ...typography.body },
  impactStatement: { color: colors.ink, fontSize: 12, lineHeight: 17, fontWeight: "900" },
  rows: { gap: spacing.sm },
  detailGroup: { gap: spacing.xs, borderTopWidth: border.hairline, borderTopColor: "rgba(19,35,27,0.28)", paddingTop: spacing.md },
  groupTitle: { color: colors.ink, fontSize: 14, fontWeight: "900" },
  detailRow: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: border.hairline,
    borderTopColor: "rgba(19,35,27,0.2)",
  },
  firstDetailRow: { borderTopWidth: 0, paddingTop: 0 },
  detailIcon: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  detailCopy: { flex: 1 },
  detailLabel: { color: colors.gray, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.5 },
  detailValue: { color: colors.ink, fontSize: 13, lineHeight: 18, fontWeight: "700", marginTop: 2 },
  reassurance: {
    borderRadius: radius.md,
    backgroundColor: colors.deepSoft,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  reassuranceText: { flex: 1, color: colors.inkSoft, fontSize: 11, lineHeight: 16, fontWeight: "700" },
  policyNote: { flexDirection: "row", gap: spacing.sm, backgroundColor: colors.sun, borderRadius: radius.md, padding: spacing.md },
  policyCopy: { flex: 1, gap: spacing.xxs },
  policyTitle: { color: colors.ink, fontSize: 15, fontWeight: "900" },
  policyText: { color: colors.inkSoft, fontSize: 11, lineHeight: 16, fontWeight: "600" },
});
