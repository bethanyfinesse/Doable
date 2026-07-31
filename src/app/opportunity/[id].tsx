import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Card } from "@/components/Card";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

const detailRows = [
  { key: "location", icon: "location" as IconName, label: "Where" },
  { key: "who", icon: "user" as IconName, label: "Who it helps" },
  { key: "duration", icon: "duration" as IconName, label: "Duration" },
  { key: "instructions", icon: "custom-date" as IconName, label: "What you’ll do" },
  { key: "dateTime", icon: "calendar" as IconName, label: "When" },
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
        <Text style={styles.title}>Opportunity not found</Text>
      </AppScreen>
    );
  }

  const values = {
    location: opportunity.remote ? "Remote" : opportunity.location,
    who: opportunity.whoItHelps,
    duration: `${opportunity.durationMinutes} minutes`,
    instructions: opportunity.instructions,
    dateTime: opportunity.dateTime ?? "A specific time is confirmed before booking.",
    accessibility: opportunity.accessibilityInfo ?? "Contact the organization for accommodations. Doable can help you ask.",
    bring: opportunity.whatToBring ?? "Comfortable clothing and anything listed in your confirmation.",
    contact: opportunity.contactInfo ?? `${opportunity.organization} volunteer coordinator · Reply through your booking`,
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OpportunityCard opportunity={opportunity} best onPress={() => {}} />

      <Card tone="plain" outlined style={styles.aboutCard}>
        <Text style={styles.sectionTitle}>About this task</Text>
        <Text style={styles.description}>{opportunity.description}</Text>
        <View style={styles.rows}>
          {detailRows.map((row) => (
            <View key={row.key} style={styles.detailRow}>
              <View style={styles.detailIcon}><Icon name={row.icon} size={18} color={colors.belleDeep} /></View>
              <View style={styles.detailCopy}>
                <Text style={styles.detailLabel}>{row.label}</Text>
                <Text style={styles.detailValue}>{values[row.key]}</Text>
              </View>
            </View>
          ))}
        </View>
      </Card>

      <View style={styles.reassurance}>
        <Icon name="check" size={18} color={colors.deep} strokeWidth={2.3} />
        <Text style={styles.reassuranceText}>Instant booking. You can update your plans from your profile.</Text>
      </View>

      <Card tone="sun" outlined style={styles.policyCard}>
        <Text style={styles.policyTitle}>Good to know</Text>
        <Text style={styles.policyText}>{opportunity.organizationInfo ?? `${opportunity.organization} coordinates this opportunity and provides instructions before it begins.`}</Text>
        <Text style={styles.policyText}>{opportunity.cancellationPolicy ?? "Plans change. Cancel from your profile as early as you can so the organization can reopen your spot."}</Text>
      </Card>

      <PrimaryButton
        onPress={() => {
          setSelectedOpportunity(opportunity);
          router.push({ pathname: mode === "solo" ? "/solo/confirm" : "/crew/matches" } as any);
        }}
      >
        I’m in — continue
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  title: { ...typography.title },
  aboutCard: { gap: spacing.md },
  sectionTitle: { color: colors.ink, fontSize: 20, fontWeight: "900" },
  description: { ...typography.body },
  rows: { gap: spacing.sm },
  detailRow: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  detailIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.lavenderSoft,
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
  policyCard: { gap: spacing.xs },
  policyTitle: { color: colors.ink, fontSize: 15, fontWeight: "900" },
  policyText: { color: colors.inkSoft, fontSize: 11, lineHeight: 16, fontWeight: "600" },
});
