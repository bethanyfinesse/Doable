import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatePanel } from "@/components/StatePanel";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { border, colors, interaction, radius, spacing, typography } from "@/theme/tokens";
import { Icon, PollIndicator } from "@/components/Icon";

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
    <AppScreen footer={<BottomNav />} footerFlush contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.headingRow}>
        <View style={styles.headingCopy}>
          <Text style={styles.title}>Your crew is{`\n`}deciding</Text>
          <View style={styles.pollMeta}><Icon name="poll-send" size={15} /><Text style={styles.subtitle}>Sent to {memberCount} members</Text><Icon name="clock" size={15} /><Text style={styles.subtitle}>Closes in <Text style={styles.pink}>24h</Text></Text></View>
        </View>
        <Icon name="burst" size={43} color={colors.action} strokeWidth={2.6} />
      </View>

      <View style={styles.cards}>
        {matches.map((item) => {
          const votes = poll?.votes[item.id] ?? 0;
          const selected = selectedId === item.id;
          return (
            <Pressable accessibilityRole="radio" accessibilityState={{ selected, disabled: hasVoted }} key={item.id} disabled={hasVoted} onPress={() => setSelectedId(item.id)} style={({ pressed }) => [styles.pollCard, selected && styles.pollSelected, hasVoted && styles.pollDisabled, pressed && styles.pollPressed]}>
              <Icon name={selected ? "radio-selected" : "radio"} size={23} color={selected ? colors.ink : colors.gray} />
              <View style={styles.pollCopy}><Text style={styles.pollTitle}>{item.title}</Text><Text style={styles.pollOrg}>{item.organization}</Text><View style={styles.pollDetails}><Icon name="calendar" size={12} /><Text style={styles.pollSmall}>This week</Text><Icon name="duration" size={12} /><Text style={styles.pollSmall}>{Math.max(1, Math.round(item.durationMinutes / 60))}h</Text></View><PollIndicator progress={(votes / memberCount) * 100} color={item.color === "belle" ? colors.belle : item.color === "grow" ? colors.grow : colors.sun} /></View>
              <View style={styles.votes}><Text style={styles.voteText}>{votes} votes</Text></View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.message}><Text style={styles.messageText}>{hasVoted ? "Thanks for voting!" : "Once voting ends, the winning option will be added to everyone’s calendar."}</Text><Mascot pose="together-wave" size={94} /></View>

      <PrimaryButton
        disabled={!selectedId || hasVoted}
        icon={hasVoted ? "check" : "arrow-right"}
        onPress={() => {
          if (selectedId) castVote(selectedId);
        }}
      >
        {hasVoted ? "Vote submitted" : "Cast my vote"}
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.md },
  headingRow: { minHeight: 110, flexDirection: "row", alignItems: "center" },
  headingCopy: { flex: 1, gap: spacing.xs },
  title: { ...typography.title, fontSize: 34, lineHeight: 34 },
  subtitle: { ...typography.body, fontSize: 10 },
  pollMeta: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 5 },
  pink: { color: colors.action, fontWeight: "900" },
  statusCard: { backgroundColor: colors.lavenderSoft, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  statusTop: { flexDirection: "row", justifyContent: "space-between" },
  statusTitle: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  statusCount: { color: colors.belleDeep, fontSize: 13, fontWeight: "900" },
  statusTrack: { height: 9, borderRadius: radius.pill, backgroundColor: colors.white, overflow: "hidden", borderWidth: border.hairline, borderColor: colors.grayLight },
  statusFill: { height: "100%", borderRadius: radius.pill, backgroundColor: colors.belleDeep },
  cards: { gap: spacing.sm },
  pollCard: { minHeight: 91, borderRadius: radius.md, borderWidth: border.default, borderColor: colors.ink, backgroundColor: colors.white, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.xs },
  pollSelected: { borderWidth: border.selected, backgroundColor: colors.action },
  pollDisabled: { opacity: interaction.disabledOpacity },
  pollPressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  pollCopy: { flex: 1, gap: 2 },
  pollTitle: { color: colors.ink, fontSize: 15, fontWeight: "900" },
  pollOrg: { color: colors.inkSoft, fontSize: 10, fontWeight: "700" },
  pollDetails: { flexDirection: "row", alignItems: "center", gap: 4 },
  pollSmall: { color: colors.inkSoft, fontSize: 9, fontWeight: "700", marginRight: 5 },
  votes: { alignSelf: "flex-end", backgroundColor: colors.white, borderRadius: radius.pill, borderWidth: border.hairline, borderColor: colors.ink, paddingHorizontal: 7, paddingVertical: 3 },
  voteText: { color: colors.ink, fontSize: 9, fontWeight: "900" },
  message: { minHeight: 112, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  messageText: { flex: 1, color: colors.ink, textAlign: "left", fontSize: 11, lineHeight: 16, fontWeight: "800" },
});
