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
import { causes } from "@/data/mockData";
import { colors, radius, spacing } from "@/theme/tokens";

export default function CausesScreen() {
  const router = useRouter();
  const { causes: selectedCauses, toggleCause } = useAppContext();
  const next = () => router.push({ pathname: "/onboarding/mode" } as any);

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={2} total={8} label="Personalize Doable" />
      <View style={styles.titleRow}>
        <SectionTitle title="What do you care about?" subtitle="Choose the causes you want your time to support." />
        <View style={styles.mascot}><Mascot pose="belle-heart" size={90} /></View>
      </View>
      <View style={styles.chipCard}>
        <View style={styles.chipRow}>
          {causes.map((cause) => (
            <Chip key={cause} label={cause} selected={selectedCauses.includes(cause)} onPress={() => toggleCause(cause)} />
          ))}
        </View>
        <Text style={styles.hint}>Pick as many as you like. Better preferences make better matches.</Text>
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
  titleRow: { minHeight: 120, position: "relative", paddingRight: 82 },
  mascot: { position: "absolute", right: -10, bottom: -8 },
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
