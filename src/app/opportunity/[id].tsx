import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function OpportunityDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { setSelectedOpportunity, mode } = useAppContext();
  const opportunity = typeof id === "string" ? getOpportunityById(id) : null;

  if (!opportunity) {
    return (
      <AppScreen>
        <Text style={styles.title}>Opportunity not found</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <Text style={styles.title}>{opportunity.title}</Text>
      <Text style={styles.subtitle}>{opportunity.organization}</Text>
      <ScrollView style={styles.section}>
        <Text style={styles.label}>What you will do</Text>
        <Text style={styles.body}>{opportunity.description}</Text>
        <Text style={styles.label}>Where</Text>
        <Text style={styles.body}>
          {opportunity.remote ? "Remote" : opportunity.location}
        </Text>
        <Text style={styles.label}>Who it helps</Text>
        <Text style={styles.body}>{opportunity.whoItHelps}</Text>
        <Text style={styles.label}>Duration</Text>
        <Text style={styles.body}>{opportunity.durationMinutes} minutes</Text>
        <Text style={styles.label}>Instructions</Text>
        <Text style={styles.body}>{opportunity.instructions}</Text>
      </ScrollView>
      <PrimaryButton
        onPress={() => {
          setSelectedOpportunity(opportunity);
          router.push({
            pathname: mode === "solo" ? "/solo/confirm" : "/crew/matches",
          } as any);
        }}
      >
        I’m in
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    color: colors.ink,
    fontWeight: "800",
    marginTop: spacing.md,
  },
  body: {
    color: colors.ink,
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
