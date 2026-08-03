import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Icon, IconName } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, fonts, radius, spacing, typography } from "@/theme/tokens";

export default function HomeScreen() {
  const router = useRouter();
  const {
    name,
    mode,
    setMode,
    timeAmount,
    timing,
    activeCrew,
    bookings,
    poll,
    hours,
    tasks,
    selectedOpportunity,
    matchSearchStarted,
  } = useAppContext();

  const latestBooking = bookings[bookings.length - 1];
  const latestOpportunity = latestBooking ? getOpportunityById(latestBooking.opportunityId) : null;
  const crewBookingConfirmed = Boolean(
    selectedOpportunity && bookings.some((booking) => booking.mode === "crew" && booking.opportunityId === selectedOpportunity.id),
  );

  const findMatch = () => router.push("/match/mode" as never);
  const repeatSearch = () => {
    if (mode === "crew" && !activeCrew) {
      router.push("/match/mode" as never);
      return;
    }
    router.push((mode === "solo" ? "/solo/matches" : "/crew/matches") as never);
  };
  const switchMode = () => {
    if (mode === "solo" && !activeCrew) {
      router.push("/onboarding/create-crew" as never);
      return;
    }
    setMode(mode === "solo" ? "crew" : "solo");
  };

  const activeStatus = poll && (poll.status === "open" || poll.status === "draft")
    ? { icon: "poll-send" as IconName, title: "Your crew is voting", body: `${poll.totalVotes} of ${activeCrew?.members.length ?? 5} votes are in.`, action: "View poll", route: "/crew/voting", tone: colors.lavenderSoft }
    : poll && (poll.status === "complete" || poll.status === "tied") && !crewBookingConfirmed
      ? { icon: "sparkle" as IconName, title: poll.status === "tied" ? "Your crew vote is tied" : "Your crew picked a winner", body: poll.status === "tied" ? "Choose the final option to keep planning." : "Review it before sending the calendar hold.", action: "View result", route: "/crew/winner", tone: colors.sun }
      : latestBooking && latestOpportunity
        ? { icon: "calendar" as IconName, title: latestBooking.mode === "crew" ? "Calendar hold sent" : "You have something upcoming", body: `${latestOpportunity.title} · ${latestOpportunity.durationMinutes} min`, action: "View details", route: `/opportunity/${latestOpportunity.id}`, tone: colors.deepSoft }
        : null;

  return (
    <AppScreen footer={<BottomNav />} contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="small" />
        <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => router.push("/profile" as never)} style={({ pressed }) => [styles.profileButton, pressed && styles.pressed]}>
          <Icon name="profile" size={20} strokeWidth={2.1} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          {name ? <Text style={styles.eyebrow}>Hi, {name.split(" ")[0]}</Text> : null}
          <Text accessibilityRole="header" style={styles.title}>Ready to help?</Text>
          <Text style={styles.subtitle}>We’ll turn the time you have into something useful.</Text>
          <View style={styles.heroAction}><PrimaryButton onPress={findMatch}>Find a match</PrimaryButton></View>
        </View>
        <View style={styles.mascot}><Mascot pose={mode === "solo" ? "dooey-wave" : "together-wave"} size={mode === "solo" ? 155 : 128} /></View>
        <View style={styles.burst}><Icon name="burst" size={40} color={colors.action} strokeWidth={2.6} /></View>
      </View>

      {matchSearchStarted ? (
        <Pressable accessibilityRole="button" onPress={repeatSearch} style={({ pressed }) => [styles.quickRepeat, pressed && styles.pressed]}>
          <View style={styles.quickIcon}><Icon name="reset" size={20} /></View>
          <View style={styles.quickCopy}>
            <Text style={styles.sectionEyebrow}>Quick repeat</Text>
            <Text style={styles.quickTitle}>{formatTime(timeAmount)} · {formatTiming(timing)} · {mode === "solo" ? "Just Me" : activeCrew?.name ?? "My Crew"}</Text>
          </View>
          <View style={styles.quickAction}><Text style={styles.quickActionText}>Find similar</Text><Icon name="arrow-right" size={16} /></View>
        </Pressable>
      ) : null}

      {activeStatus ? (
        <View style={[styles.statusCard, { backgroundColor: activeStatus.tone }]}>
          <View style={styles.statusIcon}><Icon name={activeStatus.icon} size={24} /></View>
          <View style={styles.statusCopy}><Text style={styles.statusTitle}>{activeStatus.title}</Text><Text style={styles.statusBody}>{activeStatus.body}</Text></View>
          <Pressable accessibilityRole="button" onPress={() => router.push(activeStatus.route as never)} style={styles.statusAction}><Text style={styles.statusActionText}>{activeStatus.action}</Text><Icon name="chevron-right" size={16} /></Pressable>
        </View>
      ) : null}

      <View style={styles.lowerRow}>
        <Pressable accessibilityRole="button" onPress={() => router.push("/impact" as never)} style={({ pressed }) => [styles.impactPreview, pressed && styles.pressed]}>
          <View style={styles.impactHeading}><Text style={styles.sectionEyebrow}>Your impact</Text><Icon name="sparkle" size={18} color={colors.sun} /></View>
          <View style={styles.stats}><View><Text style={styles.stat}>{hours}</Text><Text style={styles.statLabel}>hours given</Text></View><View><Text style={styles.stat}>{tasks}</Text><Text style={styles.statLabel}>tasks done</Text></View></View>
          <View style={styles.linkRow}><Text style={styles.impactLink}>View My Impact</Text><Icon name="arrow-right" size={16} color={colors.white} /></View>
        </Pressable>

        <View style={styles.modeContext}>
          <View style={styles.modeIcon}><Icon name={mode === "solo" ? "user" : "group"} size={24} /></View>
          <Text style={styles.sectionEyebrow}>Helping as</Text>
          <Text style={styles.modeTitle}>{mode === "solo" ? "Just Me" : activeCrew?.name ?? "My Crew"}</Text>
          <Pressable accessibilityRole="button" onPress={switchMode} style={styles.switchButton}><Text style={styles.switchText}>Switch</Text></Pressable>
        </View>
      </View>
    </AppScreen>
  );
}

function formatTime(minutes: number) {
  if (minutes === 240) return "Half day";
  if (minutes === 60) return "1 hour";
  return `${minutes} minutes`;
}

function formatTiming(timing: string) {
  return timing.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

const styles = StyleSheet.create({
  screen: { gap: spacing.md, paddingBottom: spacing.lg },
  topBar: { minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  profileButton: { width: 38, height: 38, borderRadius: radius.pill, backgroundColor: colors.action, borderWidth: 1.5, borderColor: colors.ink, alignItems: "center", justifyContent: "center" },
  pressed: { opacity: 0.72, transform: [{ scale: 0.985 }] },
  hero: { minHeight: 250, backgroundColor: colors.sun, borderRadius: 36, borderWidth: 2, borderColor: colors.ink, padding: spacing.lg, paddingBottom: spacing.md, overflow: "hidden", position: "relative", justifyContent: "flex-end" },
  heroCopy: { width: "100%", gap: spacing.xs, zIndex: 3 },
  eyebrow: { fontFamily: fonts.strong, color: colors.deep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.6 },
  title: { ...typography.title, width: "68%", fontSize: 39, lineHeight: 40 },
  subtitle: { ...typography.body, width: "68%", color: colors.ink, fontSize: 12, lineHeight: 17, marginBottom: spacing.xs },
  heroAction: { width: "100%", marginTop: spacing.xs },
  mascot: { position: "absolute", right: -35, bottom: -18 },
  burst: { position: "absolute", right: 18, top: 18 },
  quickRepeat: { minHeight: 76, backgroundColor: colors.action, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  quickIcon: { width: 40, height: 40, borderRadius: radius.sm, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" },
  quickCopy: { flex: 1, gap: 2 },
  sectionEyebrow: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.6, fontWeight: "900" },
  quickTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 12, lineHeight: 16, fontWeight: "900" },
  quickAction: { alignItems: "center", gap: 2 },
  quickActionText: { fontFamily: fonts.bold, color: colors.ink, fontSize: 9, fontWeight: "900" },
  statusCard: { minHeight: 86, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  statusIcon: { width: 42, height: 42, borderRadius: radius.sm, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" },
  statusCopy: { flex: 1, gap: 2 },
  statusTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 14, fontWeight: "900" },
  statusBody: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 10, lineHeight: 14, fontWeight: "700" },
  statusAction: { minHeight: 40, alignItems: "center", justifyContent: "center" },
  statusActionText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 10, fontWeight: "900" },
  lowerRow: { flexDirection: "row", gap: spacing.sm },
  impactPreview: { flex: 1.35, minHeight: 150, backgroundColor: colors.deep, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink, padding: spacing.md, justifyContent: "space-between" },
  impactHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  stats: { flexDirection: "row", gap: spacing.lg },
  stat: { fontFamily: fonts.display, color: colors.white, fontSize: 27, lineHeight: 30 },
  statLabel: { fontFamily: fonts.bold, color: colors.deepSoft, fontSize: 9, fontWeight: "800" },
  linkRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  impactLink: { fontFamily: fonts.strong, color: colors.white, fontSize: 10, fontWeight: "900" },
  modeContext: { flex: 1, minHeight: 150, backgroundColor: colors.lavenderSoft, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink, padding: spacing.md, alignItems: "flex-start", justifyContent: "space-between" },
  modeIcon: { width: 42, height: 42, borderRadius: radius.sm, backgroundColor: colors.belle, alignItems: "center", justifyContent: "center" },
  modeTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 13, lineHeight: 16, fontWeight: "900" },
  switchButton: { minHeight: 30, justifyContent: "center" },
  switchText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 10, textDecorationLine: "underline" },
});
