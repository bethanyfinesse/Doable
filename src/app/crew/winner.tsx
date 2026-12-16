import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function CrewWinnerScreen() {
  const router = useRouter();
  const { poll, setSelectedOpportunity } = useAppContext();
  const winnerId = poll?.winnerId ?? "pack-food";
  const winner = getOpportunityById(winnerId);

  return (
    <AppScreen>
      <Text style={styles.title}>We have a winner!</Text>
      <Text style={styles.body}>Your crew picked this one.</Text>
      {winner ? (
        <View style={styles.card}>
          <Text style={styles.optionTitle}>{winner.title}</Text>
          <Text style={styles.optionSubtitle}>{winner.organization}</Text>
        </View>
      ) : null}
      <PrimaryButton
        onPress={() => {
          if (winner) {
            setSelectedOpportunity(winner);
            router.push({ pathname: "/crew/confirmation" } as any);
          }
        }}
      >
        Confirm for Crew
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  body: {
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  optionTitle: {
    fontWeight: "800",
    fontSize: 20,
  },
  optionSubtitle: {
    color: colors.gray,
  },
});
