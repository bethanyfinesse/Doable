import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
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
import { colors, spacing, typography } from "@/theme/tokens";

export default function SoloMatchesScreen() {
  const router = useRouter();
  const { skills, causes, timeAmount, selectedOpportunity, setSelectedOpportunity, savedOpportunityIds, toggleSavedOpportunity } = useAppContext();
  const matches = useMemo(() => getMatches("solo", skills, causes, timeAmount), [skills, causes, timeAmount]);
  const [selectedId, setSelectedId] = useState(selectedOpportunity?.id ?? matches[0]?.id ?? null);
  const selected = matches.find((item) => item.id === selectedId) ?? matches[0];

  const viewDetails = () => {
    if (!selected) return;
    setSelectedOpportunity(selected);
    router.push({ pathname: `/opportunity/${selected.id}` } as any);
  };

  if (!matches.length) {
    return (
      <AppScreen contentStyle={styles.screen}>
        <ScreenHeader />
        <StatePanel title="No exact matches yet" body="Try widening your time or changing a preference. Your setup is saved." pose="dooey-stopwatch" tone="green" actionLabel="Change filters" onAction={() => router.replace({ pathname: "/home" } as any)} />
      </AppScreen>
    );
  }

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.headingRow}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>Made for your time</Text>
          <Text style={styles.title}>Top 3 matches for you</Text>
          <Text style={styles.subtitle}>Based on your time, skills, and what you care about.</Text>
        </View>
        <Mascot pose="dooey-running" size={92} />
      </View>

      <View style={styles.cards}>
        {matches.map((item, index) => (
          <OpportunityCard
            key={item.id}
            opportunity={item}
            saved={savedOpportunityIds.includes(item.id)}
            onToggleSaved={() => toggleSavedOpportunity(item.id)}
            best={index === 0}
            selected={selectedId === item.id}
            onPress={() => {
              setSelectedId(item.id);
              setSelectedOpportunity(item);
            }}
          />
        ))}
      </View>

      <OutlineButton onPress={() => router.replace({ pathname: "/home" } as any)}>Change filters</OutlineButton>
      <PrimaryButton onPress={viewDetails}>View details</PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  headingRow: { minHeight: 130, flexDirection: "row", alignItems: "flex-end" },
  headingCopy: { flex: 1, gap: spacing.xs },
  eyebrow: { color: colors.deep, fontSize: 11, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.8 },
  title: { ...typography.title },
  subtitle: { ...typography.body, fontSize: 13, lineHeight: 18 },
  cards: { gap: spacing.sm },
});
