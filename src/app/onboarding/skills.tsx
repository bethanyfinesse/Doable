import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Chip } from "@/components/Chip";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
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
        <View style={styles.dooey}><Mascot pose="dooey-wave" size={130} /></View>
        <Text style={styles.title}>What are you{`\n`}<Text style={styles.highlight}>best</Text> at?</Text>
        <View style={styles.prompt}><Text style={styles.promptText}>Pick all that apply.</Text><Icon name="arrow-right" size={25} /></View>
        <View style={styles.chips}>{skills.map((skill) => <Chip compact key={skill} label={skill} selected={selectedSkills.includes(skill)} onPress={() => toggleSkill(skill)} />)}</View>
      </View>

      <View style={styles.divider}><Icon name="wave" size={330} color={colors.deep} strokeWidth={1.5} /></View>

      <View style={styles.section}>
        <View style={styles.belle}><Mascot pose="belle-heart" size={125} /></View>
        <Text style={styles.title}>What do you{`\n`}<Text style={styles.highlight}>care</Text> about?</Text>
        <View style={styles.prompt}><Text style={styles.promptText}>Pick all that apply.</Text><Icon name="arrow-right" size={25} /></View>
        <View style={[styles.chips, styles.causes]}>{causes.map((cause) => <Chip compact key={cause} label={cause} selected={selectedCauses.includes(cause)} onPress={() => toggleCause(cause)} />)}</View>
      </View>

      <View style={styles.note}><Icon name="heart" size={18} color={colors.action} strokeWidth={2.2} /><Text style={styles.noteText}>You can select as many as you like.{`\n`}You can always change this later.</Text></View>
      <View style={styles.actions}><PrimaryButton onPress={next}>Continue</PrimaryButton><Pressable onPress={next} style={styles.skip}><Text style={styles.skipText}>Skip</Text></Pressable></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: 10, paddingBottom: spacing.md },
  section: { position: "relative" },
  title: { ...typography.title, fontSize: 34, lineHeight: 34, maxWidth: 300 },
  highlight: { backgroundColor: colors.action },
  prompt: { flexDirection: "row", alignItems: "center", gap: 7, marginTop: 8, marginBottom: 9 },
  promptText: { color: colors.ink, fontFamily: fonts.bold, fontSize: 11 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6, paddingRight: 42 },
  causes: { paddingLeft: 66, paddingRight: 0 },
  dooey: { position: "absolute", right: -34, top: 7, zIndex: 0 },
  belle: { position: "absolute", left: -42, top: 55 },
  divider: { height: 20, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  note: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4 },
  noteText: { color: colors.inkSoft, fontFamily: fonts.bold, fontSize: 9, lineHeight: 12 },
  actions: { marginTop: "auto", gap: 3 },
  skip: { minHeight: 30, alignItems: "center", justifyContent: "center" },
  skipText: { color: colors.ink, fontFamily: fonts.bold, fontSize: 11, textDecorationLine: "underline" },
});
