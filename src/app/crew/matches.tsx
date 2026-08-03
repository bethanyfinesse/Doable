import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatePanel } from "@/components/StatePanel";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";
import { ContextStrip } from "@/components/ContextStrip";

export default function CrewMatchesScreen() {
  const router = useRouter();
  const { skills, causes, timeAmount, setTimeAmount, timing, activeCrew, setSelectedOpportunity, startPoll, savedOpportunityIds, toggleSavedOpportunity } = useAppContext();
  const matches = useMemo(() => getMatches("crew", skills, causes, timeAmount), [skills, causes, timeAmount]);

  if (!matches.length) {
    return (
      <AppScreen contentStyle={styles.screen}>
        <ScreenHeader />
        <StatePanel title="No crew-size matches yet" body="Your selections are saved. Try another time window or adjust this search." pose="together-flag" tone="purple" actionLabel="Change time" onAction={() => router.replace("/match/time" as never)} secondaryLabel="Change timing" onSecondary={() => router.replace("/match/timing" as never)} />
        <OutlineButton onPress={() => { setTimeAmount(240); router.replace("/crew/matches" as never); }}>See broader matches</OutlineButton>
        <Pressable onPress={() => router.replace("/home" as never)} style={styles.homeAction}><Text style={styles.homeActionText}>Return Home</Text></Pressable>
      </AppScreen>
    );
  }

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.headingRow}>
        <View style={styles.headingCopy}>
          <Text style={styles.title}><Text style={styles.highlight}>Top 3</Text>{`\n`}matches</Text>
          <Text style={styles.subtitle}>Picked for {activeCrew?.name ?? "your crew"} and shared availability.</Text>
        </View>
        <Mascot pose="together-wave" size={95} />
      </View>

      <ContextStrip
        items={[
          { icon: "duration", label: `${timeAmount} min` },
          { icon: "calendar", label: timing.replace(/-/g, " ") },
          { icon: "group", label: `${activeCrew?.members.length ?? 1} people` },
        ]}
        onEdit={() => router.push("/match/mode" as never)}
      />

      <View style={styles.criteriaBar}>
        <Icon name="sparkle" size={20} color={colors.belleDeep} strokeWidth={2.1} />
        <Text style={styles.criteriaText}>Balanced for crew size, shared availability, and skills.</Text>
      </View>

      <View style={styles.cards}>
        {matches.map((item, index) => (
          <OpportunityCard
            key={item.id}
            opportunity={item}
            saved={savedOpportunityIds.includes(item.id)}
            onToggleSaved={() => toggleSavedOpportunity(item.id)}
            best={index === 0}
            matchLabel={index === 0 ? `Fits ${activeCrew?.members.length ?? 1} people · available ${timing.replace(/-/g, " ")}` : index === 1 ? `Crew-friendly · supports ${item.cause.toLowerCase()}` : `Capacity checked for your crew`}
            onPress={() => {
              setSelectedOpportunity(item);
              router.push({ pathname: `/opportunity/${item.id}` } as any);
            }}
          />
        ))}
      </View>

      <PrimaryButton
        onPress={() => {
          if (matches[0]) setSelectedOpportunity(matches[0]);
          startPoll();
          router.push({ pathname: "/crew/poll-sent" } as any);
        }}
      >
        Send to my crew
      </PrimaryButton>
      <OutlineButton onPress={() => router.push("/match/mode" as never)}>Change</OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  headingRow: { minHeight: 140, flexDirection: "row", alignItems: "flex-end", overflow: "hidden" },
  headingCopy: { flex: 1, gap: spacing.xs },
  eyebrow: { color: colors.belleDeep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  title: { ...typography.title, fontSize: 42, lineHeight: 40 },
  highlight: { backgroundColor: colors.action },
  subtitle: { ...typography.body, fontSize: 13, lineHeight: 18 },
  criteriaBar: {
    backgroundColor: colors.lavenderSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  criteriaText: { flex: 1, color: colors.inkSoft, fontSize: 11, lineHeight: 16, fontWeight: "700" },
  cards: { gap: spacing.sm },
  homeAction: { minHeight: 42, alignItems: "center", justifyContent: "center" },
  homeActionText: { color: colors.ink, fontSize: 12, fontWeight: "900", textDecorationLine: "underline" },
});
