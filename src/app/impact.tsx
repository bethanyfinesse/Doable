import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { border, colors, fonts, interaction, radius, spacing, typography } from "@/theme/tokens";
import { formatDuration } from "@/utils/formatters";

export default function ImpactScreen() {
  const router = useRouter();
  const { hours, tasks, bookings } = useAppContext();
  const recent = bookings
    .slice(-4)
    .reverse()
    .map((booking) => ({ booking, opportunity: getOpportunityById(booking.opportunityId) }))
    .filter((item): item is typeof item & { opportunity: NonNullable<typeof item.opportunity> } => Boolean(item.opportunity));
  const crewCommitments = bookings.filter((booking) => booking.mode === "crew").length;

  return (
    <AppScreen footer={<BottomNav />} footerFlush contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="small" />
        <View style={styles.sparkle}><Icon name="sparkle" size={22} color={colors.deep} /></View>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.eyebrow}>Your ripple effect</Text>
          <Text accessibilityRole="header" style={styles.heroNumber}>{hours}</Text>
          <Text style={styles.heroUnit}>{hours === 1 ? "hour given" : "hours given"}</Text>
          <Text style={styles.heroStatement}>
            {tasks ? "You keep turning ordinary pockets of time into something generous." : "The first small act is where every ripple begins."}
          </Text>
        </View>
        <View style={styles.heroMascot}><Mascot pose={tasks ? "dooey-flag" : "dooey-stopwatch"} size={136} /></View>
      </View>

      <View style={styles.resultsRow}>
        <View style={styles.resultPrimary}>
          <Icon name="check" size={21} />
          <Text style={styles.resultNumber}>{tasks}</Text>
          <Text style={styles.resultLabel}>tasks completed</Text>
        </View>
        <View style={styles.resultSecondary}>
          <Icon name="community" size={21} />
          <Text style={styles.resultNumber}>{crewCommitments}</Text>
          <Text style={styles.resultLabel}>{crewCommitments === 1 ? "crew commitment" : "crew commitments"}</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>{recent.length ? "The good you’ve done" : "Your story starts here"}</Text>
        {recent.length ? <Text style={styles.sectionMeta}>{recent.length} recent</Text> : null}
      </View>

      {recent.length ? (
        <View style={styles.timeline}>
          {recent.map(({ booking, opportunity }, index) => (
            <Pressable
              key={booking.id}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: `/opportunity/${opportunity.id}` } as any)}
              style={({ pressed }) => [styles.timelineRow, pressed && styles.pressed]}
            >
              <View style={styles.timelineMarker}>
                <View style={styles.timelineDot}><Icon name={booking.mode === "crew" ? "crew" : "heart"} size={16} /></View>
                {index < recent.length - 1 ? <View style={styles.timelineLine} /> : null}
              </View>
              <View style={styles.timelineCopy}>
                <Text style={styles.timelineTitle}>{opportunity.title}</Text>
                <Text style={styles.timelineMeta}>{opportunity.organization} · {formatDuration(booking.durationMinutes)} · {booking.mode === "crew" ? booking.crewName ?? "With your crew" : "Solo"}</Text>
              </View>
              <Icon name="chevron-right" size={18} color={colors.gray} />
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={styles.emptyStory}>
          <View style={styles.emptyIcon}><Icon name="heart" size={28} color={colors.deep} /></View>
          <View style={styles.emptyCopy}>
            <Text style={styles.emptyTitle}>Make one doable promise.</Text>
            <Text style={styles.emptyBody}>Choose a task that fits the time you already have. We’ll keep the story here.</Text>
          </View>
        </View>
      )}

      <PrimaryButton icon="plus" onPress={() => router.push("/match/mode" as never)}>
        {tasks ? "Keep the ripple going" : "Find my first match"}
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.lg },
  topBar: { minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sparkle: { width: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.sun, alignItems: "center", justifyContent: "center" },
  hero: { minHeight: 300, backgroundColor: colors.deep, borderRadius: radius.xl, padding: spacing.lg, position: "relative", overflow: "hidden", justifyContent: "flex-end" },
  heroCopy: { width: "64%", gap: spacing.xxs, zIndex: 2 },
  eyebrow: { fontFamily: fonts.strong, color: colors.grow, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.8 },
  heroNumber: { fontFamily: fonts.display, color: colors.white, fontSize: 76, lineHeight: 76, letterSpacing: -3 },
  heroUnit: { fontFamily: fonts.strong, color: colors.sun, fontSize: 18, lineHeight: 22, fontWeight: "900" },
  heroStatement: { fontFamily: fonts.bold, color: colors.white, fontSize: 12, lineHeight: 17, fontWeight: "700", marginTop: spacing.xs },
  heroMascot: { position: "absolute", right: spacing.xxs, bottom: 17 },
  resultsRow: { flexDirection: "row", gap: spacing.sm },
  resultPrimary: { flex: 1, minHeight: 132, backgroundColor: colors.action, borderRadius: radius.lg, padding: spacing.md, justifyContent: "space-between" },
  resultSecondary: { flex: 1, minHeight: 132, backgroundColor: colors.sun, borderRadius: radius.lg, padding: spacing.md, justifyContent: "space-between" },
  resultNumber: { fontFamily: fonts.display, color: colors.ink, fontSize: 31, lineHeight: 34 },
  resultLabel: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 10, lineHeight: 13, fontWeight: "800" },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  sectionTitle: { ...typography.heading, fontSize: 22 },
  sectionMeta: { fontFamily: fonts.bold, color: colors.gray, fontSize: 10, fontWeight: "800" },
  timeline: { gap: 0 },
  timelineRow: { minHeight: 76, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  timelineMarker: { alignSelf: "stretch", width: 38, alignItems: "center" },
  timelineDot: { width: 36, height: 36, borderRadius: radius.pill, backgroundColor: colors.lavender, alignItems: "center", justifyContent: "center", zIndex: 2 },
  timelineLine: { position: "absolute", top: 36, bottom: -40, width: border.default, backgroundColor: colors.ink },
  timelineCopy: { flex: 1, gap: 3 },
  timelineTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 14, fontWeight: "900" },
  timelineMeta: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 10, lineHeight: 14, fontWeight: "700" },
  emptyStory: { minHeight: 112, backgroundColor: colors.deepSoft, borderRadius: radius.lg, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.md },
  emptyIcon: { width: 50, height: 50, borderRadius: radius.pill, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  emptyCopy: { flex: 1, gap: 4 },
  emptyTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 15, fontWeight: "900" },
  emptyBody: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 11, lineHeight: 16, fontWeight: "700" },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
});
