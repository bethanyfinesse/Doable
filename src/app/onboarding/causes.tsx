import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Chip } from "@/components/Chip";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { causes } from "@/data/mockData";
import { colors, fonts, spacing, typography } from "@/theme/tokens";

export default function CausesScreen() {
  const router = useRouter();
  const { causes: selectedCauses, toggleCause } = useAppContext();
  const next = () => router.push({ pathname: "/onboarding/mode" } as any);
  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <Text style={styles.title}>What do you{`\n`}<Text style={styles.highlight}>care</Text> about?</Text>
        <View style={styles.belle}><Mascot pose="belle-heart" size={145} /></View>
      </View>
      <View style={styles.prompt}><Text style={styles.promptText}>Pick all that apply.</Text><Icon name="arrow-right" size={26} /></View>
      <View style={styles.chips}>{causes.map((cause) => <Chip key={cause} label={cause} selected={selectedCauses.includes(cause)} onPress={() => toggleCause(cause)} />)}</View>
      <View style={styles.note}><Icon name="heart" size={20} color={colors.action} strokeWidth={2.2} /><Text style={styles.noteText}>You can select as many as you like. You can always change this later.</Text></View>
      <View style={styles.actions}><PrimaryButton onPress={next}>Continue</PrimaryButton><Pressable onPress={next} style={styles.skip}><Text style={styles.skipText}>Skip</Text></Pressable></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.md },
  hero: { minHeight: 190, position: "relative" },
  title: { ...typography.title, fontSize: 39, lineHeight: 39, maxWidth: 320, zIndex: 2 },
  highlight: { backgroundColor: colors.action },
  belle: { position: "absolute", right: -28, bottom: -25 },
  prompt: { flexDirection: "row", alignItems: "center", gap: 8 },
  promptText: { fontFamily: fonts.bold, fontSize: 12, color: colors.ink },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  note: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 4 },
  noteText: { flex: 1, color: colors.inkSoft, fontFamily: fonts.bold, fontSize: 11, lineHeight: 15 },
  actions: { marginTop: "auto", gap: 4 },
  skip: { minHeight: 36, alignItems: "center", justifyContent: "center" },
  skipText: { fontFamily: fonts.bold, color: colors.ink, fontSize: 12, textDecorationLine: "underline" },
});
