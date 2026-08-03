import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TextButton } from "@/components/TextButton";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { border, colors, fonts, interaction, radius, spacing, typography } from "@/theme/tokens";

export default function CrewScreen() {
  const router = useRouter();
  const { activeCrew, poll, bookings } = useAppContext();
  const crewBookings = bookings.filter((booking) => booking.mode === "crew");
  const latestBooking = crewBookings[crewBookings.length - 1];
  const latestOpportunity = latestBooking ? getOpportunityById(latestBooking.opportunityId) : null;

  if (!activeCrew) {
    return (
      <AppScreen footer={<BottomNav />} footerFlush contentStyle={styles.screen}>
        <Wordmark size="small" />
        <View style={styles.emptyHero}>
          <Mascot pose="together-wave" size={142} />
          <Text accessibilityRole="header" style={styles.emptyTitle}>Good gets better together.</Text>
          <Text style={styles.emptyBody}>Create or join a crew, then choose one plan everyone can show up for.</Text>
        </View>
        <PrimaryButton onPress={() => router.push("/onboarding/create-crew" as never)}>Start a crew</PrimaryButton>
        <TextButton onPress={() => router.push("/onboarding/join-crew" as never)}>Join with a code</TextButton>
      </AppScreen>
    );
  }

  const pollStatus = poll?.status === "open" || poll?.status === "draft"
    ? { eyebrow: "Vote in progress", title: `${poll.totalVotes} of ${activeCrew.members.length} votes are in`, body: "Your crew is choosing the plan that works best.", action: "Open the poll", route: "/crew/voting", tone: colors.action }
    : poll?.status === "complete" || poll?.status === "tied"
      ? { eyebrow: poll.status === "tied" ? "Decision needed" : "The crew has spoken", title: poll.status === "tied" ? "Your vote needs a tiebreaker" : "A winning plan is ready", body: "Review the result and turn the decision into a commitment.", action: "See the result", route: "/crew/winner", tone: colors.sun }
      : latestOpportunity
        ? { eyebrow: "Up next", title: latestOpportunity.title, body: `${latestOpportunity.organization} · ${latestOpportunity.durationMinutes} minutes`, action: "View the plan", route: `/opportunity/${latestOpportunity.id}`, tone: colors.deepSoft }
        : null;

  return (
    <AppScreen footer={<BottomNav />} footerFlush contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="small" />
        <View style={styles.memberCount}><Icon name="crew" size={17} /><Text style={styles.memberCountText}>{activeCrew.members.length}</Text></View>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.eyebrow}>Your crew</Text>
          <Text accessibilityRole="header" style={styles.title}>{activeCrew.name}</Text>
          <Text style={styles.subtitle}>One small plan. A whole crew showing up.</Text>
        </View>
        <View style={styles.heroMascot}><Mascot pose="together-wave" size={134} /></View>
      </View>

      <View style={styles.memberBand}>
        <View style={styles.memberHeading}>
          <Text style={styles.sectionTitle}>The people in it</Text>
          <Text style={styles.crewCode}>Code {activeCrew.code}</Text>
        </View>
        <View style={styles.members}>
          {activeCrew.members.map((member, index) => (
            <View key={`${member}-${index}`} style={styles.member}>
              <View style={[styles.avatar, index % 3 === 1 && styles.avatarPurple, index % 3 === 2 && styles.avatarGreen]}><Text style={styles.avatarText}>{member.charAt(0)}</Text></View>
              <Text style={styles.memberName} numberOfLines={1}>{member}</Text>
            </View>
          ))}
        </View>
      </View>

      {pollStatus ? (
        <Pressable accessibilityRole="button" onPress={() => router.push(pollStatus.route as never)} style={({ pressed }) => [styles.decisionCard, { backgroundColor: pollStatus.tone }, pressed && styles.pressed]}>
          <View style={styles.decisionIcon}><Icon name={poll ? "poll-send" : "calendar"} size={24} /></View>
          <View style={styles.decisionCopy}>
            <Text style={styles.decisionEyebrow}>{pollStatus.eyebrow}</Text>
            <Text style={styles.decisionTitle}>{pollStatus.title}</Text>
            <Text style={styles.decisionBody}>{pollStatus.body}</Text>
          </View>
          <View style={styles.decisionAction}><Text style={styles.decisionActionText}>{pollStatus.action}</Text><Icon name="chevron-right" size={17} /></View>
        </Pressable>
      ) : (
        <View style={styles.firstPlan}>
          <View style={styles.firstPlanCopy}>
            <Text style={styles.decisionEyebrow}>No open plan</Text>
            <Text style={styles.firstPlanTitle}>Give the group chat something to agree on.</Text>
            <Text style={styles.decisionBody}>We’ll find three options that fit the time your crew has.</Text>
          </View>
          <Mascot pose="belle-community" size={104} />
        </View>
      )}

      <View style={styles.resultsStrip}>
        <View><Text style={styles.resultNumber}>{crewBookings.length}</Text><Text style={styles.resultLabel}>shared tasks</Text></View>
        <View style={styles.resultDivider} />
        <View><Text style={styles.resultNumber}>{crewBookings.reduce((total, booking) => total + booking.durationMinutes, 0)}</Text><Text style={styles.resultLabel}>minutes given together</Text></View>
      </View>

      <PrimaryButton icon="plus" onPress={() => router.push("/match/mode" as never)}>Find a crew match</PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.lg },
  topBar: { minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  memberCount: { minWidth: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.lavender, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4 },
  memberCountText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 11, fontWeight: "900" },
  hero: { minHeight: 250, backgroundColor: colors.lavender, borderRadius: radius.xl, padding: spacing.lg, position: "relative", justifyContent: "flex-end", overflow: "hidden" },
  heroCopy: { width: "64%", gap: spacing.xs, zIndex: 2 },
  eyebrow: { fontFamily: fonts.strong, color: colors.belleDeep, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.8 },
  title: { ...typography.title, fontSize: 38, lineHeight: 39 },
  subtitle: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 12, lineHeight: 17, fontWeight: "700" },
  heroMascot: { position: "absolute", right: 0, bottom: 22 },
  memberBand: { gap: spacing.md },
  memberHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { ...typography.heading, fontSize: 19 },
  crewCode: { fontFamily: fonts.strong, color: colors.belleDeep, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.5 },
  members: { flexDirection: "row", justifyContent: "space-between", gap: spacing.xs },
  member: { flex: 1, minWidth: 0, alignItems: "center", gap: 5 },
  avatar: { width: 42, height: 42, borderRadius: radius.pill, backgroundColor: colors.action, alignItems: "center", justifyContent: "center" },
  avatarPurple: { backgroundColor: colors.belle },
  avatarGreen: { backgroundColor: colors.grow },
  avatarText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 15, fontWeight: "900" },
  memberName: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 8, fontWeight: "800" },
  decisionCard: { minHeight: 150, borderRadius: radius.lg, padding: spacing.lg, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  decisionIcon: { width: 46, height: 46, borderRadius: radius.md, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  decisionCopy: { flex: 1, gap: 3 },
  decisionEyebrow: { fontFamily: fonts.strong, color: colors.inkSoft, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.6 },
  decisionTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 16, lineHeight: 19, fontWeight: "900" },
  decisionBody: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 10, lineHeight: 14, fontWeight: "700" },
  decisionAction: { alignItems: "center", gap: 4, maxWidth: 60 },
  decisionActionText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 9, lineHeight: 11, textAlign: "center", fontWeight: "900" },
  firstPlan: { minHeight: 154, backgroundColor: colors.sun, borderRadius: radius.lg, padding: spacing.md, flexDirection: "row", alignItems: "center", overflow: "hidden" },
  firstPlanCopy: { flex: 1, gap: 4 },
  firstPlanTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 17, lineHeight: 20, fontWeight: "900" },
  resultsStrip: { minHeight: 82, backgroundColor: colors.deep, borderRadius: radius.lg, padding: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  resultNumber: { fontFamily: fonts.display, color: colors.white, fontSize: 25, lineHeight: 28 },
  resultLabel: { fontFamily: fonts.bold, color: colors.deepSoft, fontSize: 9, fontWeight: "800" },
  resultDivider: { width: border.hairline, alignSelf: "stretch", backgroundColor: colors.deepSoft },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  emptyHero: { minHeight: 350, backgroundColor: colors.lavender, borderRadius: radius.xl, padding: spacing.lg, alignItems: "center", justifyContent: "center", gap: spacing.md },
  emptyTitle: { ...typography.title, textAlign: "center" },
  emptyBody: { ...typography.body, textAlign: "center" },
});
