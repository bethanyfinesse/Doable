import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Chip } from "@/components/Chip";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { TextButton } from "@/components/TextButton";
import { useAppContext } from "@/context/AppContext";
import { causes, skills } from "@/data/mockData";
import { colors, fonts, spacing, typography } from "@/theme/tokens";

export default function SkillsScreen() {
  const router = useRouter();
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const { skills: selectedSkills, causes: selectedCauses, toggleSkill, toggleCause } = useAppContext();
  const next = () => router.push((returnTo || "/onboarding/mode") as never);

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.section}>
        <View style={styles.sectionHero}>
          <Text style={styles.title}>What are you{`\n`}<Text style={styles.highlight}>best</Text> at?</Text>
          <Mascot pose="dooey-wave" size={108} />
        </View>
        <Text style={styles.promptText}>Pick all that apply.</Text>
        <View style={styles.chips}>{skills.map((skill) => <Chip compact key={skill} label={skill} selected={selectedSkills.includes(skill)} onPress={() => toggleSkill(skill)} />)}</View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHero}>
          <Mascot pose="belle-heart" size={104} />
          <Text style={styles.title}>What do you{`\n`}<Text style={styles.highlight}>care</Text> about?</Text>
        </View>
        <Text style={styles.promptText}>Pick all that apply.</Text>
        <View style={[styles.chips, styles.causes]}>{causes.map((cause) => <Chip compact key={cause} label={cause} selected={selectedCauses.includes(cause)} onPress={() => toggleCause(cause)} />)}</View>
      </View>

      <View style={styles.actions}><PrimaryButton onPress={next}>Continue</PrimaryButton><TextButton onPress={next}>Skip</TextButton></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.md },
  section: { position: "relative" },
  sectionHero: { minHeight: 112, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  title: { ...typography.title, fontSize: 34, lineHeight: 34, maxWidth: 300 },
  highlight: { backgroundColor: colors.action },
  promptText: { color: colors.inkSoft, fontFamily: fonts.bold, fontSize: 11, marginTop: spacing.xs, marginBottom: spacing.sm },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  causes: {},
  actions: { marginTop: "auto", gap: 3 },
});
