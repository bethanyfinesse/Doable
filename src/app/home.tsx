import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Wordmark } from "@/components/Wordmark";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SegmentedToggle } from "@/components/SegmentedToggle";
import { TimeSelector } from "@/components/TimeSelector";
import { TimingSelector } from "@/components/TimingSelector";
import { Chip } from "@/components/Chip";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing } from "@/theme/tokens";
import { causes, skills, timingOptions } from "@/data/mockData";

export default function HomeScreen() {
  const router = useRouter();
  const {
    mode,
    setMode,
    timeAmount,
    setTimeAmount,
    timing,
    setTiming,
    skills: selectedSkills,
    causes: selectedCauses,
    activeCrew,
  } = useAppContext();

  return (
    <AppScreen>
      <View style={styles.header}>
        <Wordmark />
        <Text style={styles.title}>Ready to help?</Text>
        <Text style={styles.subtitle}>
          Find quick volunteering tasks for{" "}
          {mode === "solo" ? "you" : "your crew"}.
        </Text>
      </View>
      <SegmentedToggle
        options={[
          { label: "Just Me", value: "solo" },
          { label: "My Crew", value: "crew" },
        ]}
        value={mode}
        onChange={(value) => setMode(value as "solo" | "crew")}
      />
      <TimeSelector selection={timeAmount} onSelect={setTimeAmount} />
      <View>
        <Text style={styles.sectionTitle}>Best at</Text>
        <View style={styles.chipRow}>
          {skills.slice(0, 4).map((skill) => (
            <Chip
              key={skill}
              label={skill}
              selected={selectedSkills.includes(skill)}
              onPress={() => {}}
            />
          ))}
        </View>
      </View>
      <View>
        <Text style={styles.sectionTitle}>Cares about</Text>
        <View style={styles.chipRow}>
          {causes.slice(0, 4).map((cause) => (
            <Chip
              key={cause}
              label={cause}
              selected={selectedCauses.includes(cause)}
              onPress={() => {}}
            />
          ))}
        </View>
      </View>
      <TimingSelector
        options={mode === "crew" ? timingOptions.crew : timingOptions.solo}
        selected={timing}
        onSelect={(value) => setTiming(value)}
      />
      {mode === "crew" && !activeCrew ? (
        <PrimaryButton
          onPress={() =>
            router.push({ pathname: "/onboarding/create-crew" } as any)
          }
        >
          Create or Join a Crew
        </PrimaryButton>
      ) : (
        <PrimaryButton
          onPress={() =>
            router.push({
              pathname: mode === "solo" ? "/solo/matches" : "/crew/matches",
            } as any)
          }
        >
          Show matches
        </PrimaryButton>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    fontSize: 16,
  },
  sectionTitle: {
    fontWeight: "800",
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
});
