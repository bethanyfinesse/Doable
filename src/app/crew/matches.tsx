import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function CrewMatchesScreen() {
  const router = useRouter();
  const { skills, causes, timeAmount, setSelectedOpportunity, startPoll } =
    useAppContext();
  const matches = getMatches("crew", skills, causes, timeAmount);

  return (
    <AppScreen>
      <Text style={styles.title}>Top 3 matches for your crew</Text>
      {matches.map((item) => (
        <OpportunityCard
          key={item.id}
          opportunity={item}
          onPress={() => setSelectedOpportunity(item)}
        />
      ))}
      <PrimaryButton
        onPress={() => {
          startPoll();
          router.push({ pathname: "/crew/poll-sent" } as any);
        }}
      >
        Send Crew poll
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
    marginBottom: spacing.lg,
  },
});
