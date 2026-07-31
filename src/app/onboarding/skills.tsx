import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Chip } from "@/components/Chip";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { skills } from "@/data/mockData";
import { colors, radius, spacing } from "@/theme/tokens";

export default function SkillsScreen() {
  const router = useRouter();
  const { skills: selectedSkills, toggleSkill } = useAppContext();
  const next = () => router.push({ pathname: "/onboarding/causes" } as any);

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={1} total={8} label="Personalize Doable" />
      <View style={styles.titleRow}>
        <SectionTitle title="What are you best at?" subtitle="Pick all that apply. You can change this anytime." />
        <View style={styles.mascot}><Mascot pose="dooey-wave" size={86} /></View>
      </View>
      <View style={styles.chipCard}>
        <View style={styles.chipRow}>
          {skills.map((skill) => (
            <Chip key={skill} label={skill} selected={selectedSkills.includes(skill)} onPress={() => toggleSkill(skill)} />
          ))}
        </View>
        <Text style={styles.hint}>No specific skill? Choose “Just time.” Showing up is a skill too.</Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton onPress={next}>Continue</PrimaryButton>
        <Pressable onPress={next} style={styles.skip}><Text style={styles.skipText}>Skip for now</Text></Pressable>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  titleRow: { minHeight: 118, position: "relative", paddingRight: 78 },
  mascot: { position: "absolute", right: -8, bottom: -10 },
  chipCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.grayLight,
    padding: spacing.lg,
    gap: spacing.md,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  hint: { color: colors.inkSoft, fontSize: 12, lineHeight: 17, fontWeight: "700" },
  actions: { marginTop: "auto", gap: spacing.xs },
  skip: { minHeight: 42, alignItems: "center", justifyContent: "center" },
  skipText: { color: colors.ink, fontWeight: "800", textDecorationLine: "underline" },
});
