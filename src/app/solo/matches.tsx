import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { OpportunityCard } from "@/components/OpportunityCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function SoloMatchesScreen() {
  const router = useRouter();
  const {
    skills,
    causes,
    timeAmount,
    selectedOpportunity,
    setSelectedOpportunity,
  } = useAppContext();
  const matches = getMatches("solo", skills, causes, timeAmount);

  return (
    <AppScreen>
      <Text style={styles.title}>Top 3 matches</Text>
      {matches.map((item, index) => (
        <OpportunityCard
          key={item.id}
          opportunity={item}
          best={index === 0}
          onPress={() => {
            setSelectedOpportunity(item);
            router.push({ pathname: `/opportunity/${item.id}` } as any);
          }}
        />
      ))}
      <PrimaryButton
        onPress={() => {
          if (matches.length > 0) {
            setSelectedOpportunity(matches[0]);
            router.push({ pathname: `/opportunity/${matches[0].id}` } as any);
          }
        }}
      >
        View details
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
