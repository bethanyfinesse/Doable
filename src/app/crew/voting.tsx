import { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatePanel } from "@/components/StatePanel";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export default function CrewVotingScreen() {
  const router = useRouter();
  const { skills, causes, timeAmount, poll, castVote, activeCrew } = useAppContext();
  const matches = useMemo(() => getMatches("crew", skills, causes, timeAmount), [skills, causes, timeAmount]);
  const [selectedId, setSelectedId] = useState(poll?.optionId ?? matches[0]?.id ?? null);
  const memberCount = Math.max(1, activeCrew?.members.length ?? 5);
  const hasVoted = Boolean(poll?.optionId);

  useEffect(() => {
    if (poll?.status === "complete" || poll?.status === "tied") {
      router.replace({ pathname: "/crew/winner" } as any);
    }
  }, [poll?.status, router]);

  if (!poll) {
    return (
      <AppScreen contentStyle={styles.screen}>
        <ScreenHeader />
        <StatePanel title="No active poll" body="Choose crew matches first, then send a poll everyone can vote on." pose="dooey-flag" actionLabel="See crew matches" onAction={() => router.replace({ pathname: "/crew/matches" } as any)} />
      </AppScreen>
    );
  }

  if (poll.status === "failed" || poll.status === "expired") {
    return (
      <AppScreen contentStyle={styles.screen}>
        <ScreenHeader />
        <StatePanel title={poll.status === "expired" ? "This poll has closed" : "The poll didn’t send"} body="Your crew and preferences are safe. Start a fresh poll when you’re ready." pose="belle-community" tone="purple" actionLabel="Try again" onAction={() => router.replace({ pathname: "/crew/matches" } as any)} />
      </AppScreen>
    );
  }

  return (
    <AppScreen footer={<BottomNav />} contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.headingRow}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>Closes in 24 hours</Text>
          <Text style={styles.title}>Crew voting</Text>
          <Text style={styles.subtitle}>{poll?.totalVotes ?? 0} of {memberCount} votes are in.</Text>
        </View>
        <Mascot pose="dooey-wave" size={84} />
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusTop}>
          <Text style={styles.statusTitle}>{hasVoted ? "Thanks for voting!" : "Choose your favorite"}</Text>
          <Text style={styles.statusCount}>{poll?.totalVotes ?? 0}/{memberCount}</Text>
        </View>
        <View style={styles.statusTrack}>
          <View style={[styles.statusFill, { width: `${Math.min(100, ((poll?.totalVotes ?? 0) / memberCount) * 100)}%` }]} />
        </View>
      </View>

      <View style={styles.cards}>
        {matches.map((item) => {
          const votes = poll?.votes[item.id] ?? 0;
          return (
            <OpportunityCard
              key={item.id}
              opportunity={item}
              selected={selectedId === item.id}
              voteCount={votes}
              progress={(votes / memberCount) * 100}
              onPress={() => {
                if (!hasVoted) setSelectedId(item.id);
              }}
            />
          );
        })}
      </View>

      <PrimaryButton
        disabled={!selectedId || hasVoted}
        icon={hasVoted ? "✓" : "→"}
        onPress={() => {
          if (selectedId) castVote(selectedId);
        }}
      >
        {hasVoted ? "Vote submitted" : "Cast my vote"}
      </PrimaryButton>
      {__DEV__ ? <OutlineButton onPress={() => router.replace({ pathname: "/crew/winner" } as any)}>Preview result</OutlineButton> : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  headingRow: { minHeight: 110, flexDirection: "row", alignItems: "flex-end" },
  headingCopy: { flex: 1, gap: spacing.xs },
  eyebrow: { color: colors.dooey, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title },
  subtitle: { ...typography.body, fontSize: 13 },
  statusCard: { backgroundColor: colors.lavenderSoft, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  statusTop: { flexDirection: "row", justifyContent: "space-between" },
  statusTitle: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  statusCount: { color: colors.belleDeep, fontSize: 13, fontWeight: "900" },
  statusTrack: { height: 9, borderRadius: radius.pill, backgroundColor: colors.white, overflow: "hidden", borderWidth: 1, borderColor: colors.grayLight },
  statusFill: { height: "100%", borderRadius: radius.pill, backgroundColor: colors.belleDeep },
  cards: { gap: spacing.sm },
});
