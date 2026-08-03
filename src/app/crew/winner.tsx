import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatePanel } from "@/components/StatePanel";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function CrewWinnerScreen() {
  const router = useRouter();
  const { poll, setSelectedOpportunity, activeCrew } = useAppContext();
  const tiedIds = poll?.status === "tied"
    ? Object.entries(poll.votes)
        .filter(([, count]) => count === Math.max(...Object.values(poll.votes)))
        .map(([id]) => id)
    : [];
  const [organizerChoice, setOrganizerChoice] = useState<string | null>(tiedIds[0] ?? null);

  if (!poll) {
    return <AppScreen><ScreenHeader /><StatePanel title="No crew poll yet" body="Choose crew matches and send a poll before viewing a result." actionLabel="Find crew matches" onAction={() => router.replace({ pathname: "/crew/matches" } as never)} tone="purple" /></AppScreen>;
  }

  if (poll.status === "open" || poll.status === "draft") {
    return <AppScreen><ScreenHeader /><StatePanel title="Voting is still open" body={`${poll.totalVotes} votes are in. Doable will show the result when everyone votes or the poll closes.`} actionLabel="Return to poll" onAction={() => router.replace({ pathname: "/crew/voting" } as never)} tone="purple" /></AppScreen>;
  }

  if (poll.status === "tied") {
    const tiedOptions = tiedIds.map(getOpportunityById).filter((item) => item !== null);
    return (
      <AppScreen contentStyle={styles.screen}>
        <ScreenHeader />
        <View style={styles.tieHeader}>
          <Text style={styles.eyebrow}>Organizer decision needed</Text>
          <Text accessibilityRole="header" style={styles.title}>The vote is tied.</Text>
          <Text style={styles.subtitle}>Nothing was selected automatically. Choose between the tied options, or return to the poll.</Text>
        </View>
        {tiedOptions.map((option) => <OpportunityCard key={option.id} opportunity={option} selected={organizerChoice === option.id} voteCount={poll.votes[option.id]} onPress={() => setOrganizerChoice(option.id)} />)}
        <PrimaryButton disabled={!organizerChoice} onPress={() => {
          const selected = organizerChoice ? getOpportunityById(organizerChoice) : null;
          if (!selected) return;
          setSelectedOpportunity(selected);
          router.push({ pathname: "/crew/confirmation" } as never);
        }}>Confirm organizer choice</PrimaryButton>
      </AppScreen>
    );
  }

  const winner = poll.winnerId ? getOpportunityById(poll.winnerId) : null;
  if (!winner) {
    return <AppScreen><ScreenHeader /><StatePanel title="The result needs another look" body="The selected opportunity may no longer be available. Return to matches to choose a replacement." actionLabel="Find new matches" onAction={() => router.replace({ pathname: "/crew/matches" } as never)} tone="pink" /></AppScreen>;
  }

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <View style={styles.confettiRow}><Icon name="sparkle" size={24} color={colors.action} /><Icon name="circle" size={15} color={colors.sun} /><Icon name="wave" size={24} color={colors.deep} /></View>
        <Text style={styles.eyebrow}>Poll complete</Text>
        <Text accessibilityRole="header" style={styles.title}>Your crew picked{`\n`}a winner.</Text>
        <Text style={styles.subtitle}>{activeCrew?.name ?? "Your crew"} picked the option with the most votes.</Text>
        <View style={styles.mascot}><Mascot pose="together-flag" size={140} /></View>
      </View>
      <OpportunityCard opportunity={winner} best selected voteCount={poll.votes[winner.id]} />
      <View style={styles.autoConfirm}><View style={styles.autoIcon}><Icon name="check" size={18} color={colors.white} strokeWidth={2.3} /></View><View style={styles.autoCopy}><Text style={styles.autoTitle}>Ready for your crew</Text><Text style={styles.autoBody}>Review the details before the calendar hold is sent.</Text></View></View>
      <PrimaryButton onPress={() => { setSelectedOpportunity(winner); router.push({ pathname: "/crew/confirmation" } as never); }}>Review crew details</PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, justifyContent: "center" },
  hero: { alignItems: "center", gap: spacing.xs },
  tieHeader: { gap: spacing.xs },
  confettiRow: { flexDirection: "row", gap: spacing.xl },
  confetti: { color: colors.action, fontSize: 22, fontWeight: "900" },
  eyebrow: { color: colors.deep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title, textAlign: "center" },
  subtitle: { ...typography.body, textAlign: "center", fontSize: 13 },
  mascot: { minHeight: 140, marginTop: spacing.xs },
  autoConfirm: { backgroundColor: colors.deepSoft, borderRadius: radius.md, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  autoIcon: { width: 38, height: 38, borderRadius: radius.pill, backgroundColor: colors.deep, alignItems: "center", justifyContent: "center" },
  autoIconText: { color: colors.white, fontSize: 18, fontWeight: "900" },
  autoCopy: { flex: 1 },
  autoTitle: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  autoBody: { color: colors.inkSoft, fontSize: 10, fontWeight: "600", marginTop: 2 },
});
