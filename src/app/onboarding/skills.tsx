import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { Chip } from "@/components/Chip";
import { useAppContext } from "@/context/AppContext";
import { skills } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function SkillsScreen() {
  const router = useRouter();
  const { skills: selectedSkills, toggleSkill } = useAppContext();
  return (
    <AppScreen>
      <Text style={styles.title}>What are you best at?</Text>
      <Text style={styles.subtitle}>
        Choose any skills that match your strengths.
      </Text>
      <View style={styles.chipRow}>
        {skills.map((skill) => (
          <Chip
            key={skill}
            label={skill}
            selected={selectedSkills.includes(skill)}
            onPress={() => toggleSkill(skill)}
          />
        ))}
      </View>
      <PrimaryButton
        onPress={() => router.push({ pathname: "/onboarding/causes" } as any)}
      >
        Continue
      </PrimaryButton>
      <OutlineButton
        onPress={() => router.push({ pathname: "/onboarding/causes" } as any)}
      >
        Skip
      </OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
