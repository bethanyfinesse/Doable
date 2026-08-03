import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { border, colors, fonts, interaction, radius, spacing, typography } from "@/theme/tokens";
import { Mode } from "@/types";
import { TextButton } from "@/components/TextButton";

export default function MatchModeScreen() {
  const router = useRouter();
  const { mode, setMode, activeCrew } = useAppContext();
  const { height, width } = useWindowDimensions();
  const compact = width < 360 || height < 740;
  const choose = (value: Mode) => setMode(value);
  const continueSolo = () => { setMode("solo"); router.push("/match/time" as never); };

  return (
    <AppScreen
      contentStyle={styles.screen}
      footer={mode !== "crew" || activeCrew ? <PrimaryButton onPress={() => router.push("/match/time" as never)}>Continue</PrimaryButton> : undefined}
    >
      <MatchFlowHeader step={1} />
      <View style={styles.hero}>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={[styles.title, compact && styles.compactTitle]}>How do you{`\n`}want to help?</Text>
          <Text style={styles.body}>Choose the context for this search.</Text>
        </View>
        <Mascot pose={mode === "solo" ? "dooey-wave" : "together-wave"} size={compact ? 98 : 112} />
      </View>

      <View accessibilityRole="radiogroup" style={styles.options}>
        <ModeOption title="Just Me" body="Find something that fits your time." icon="user" tone={colors.action} selected={mode === "solo"} onPress={() => choose("solo")} />
        <ModeOption title={activeCrew?.name ?? "My Crew"} body={activeCrew ? `${activeCrew.members.length} people · vote together` : "Create or join a crew to match together."} icon="group" tone={colors.belle} selected={mode === "crew"} onPress={() => choose("crew")} />
      </View>

      {mode === "crew" && !activeCrew ? (
        <View style={styles.missingCrew}>
          <Text style={styles.missingTitle}>You need a crew for this search.</Text>
          <PrimaryButton small icon="group" onPress={() => router.push({ pathname: "/onboarding/create-crew", params: { returnTo: "/match/time" } } as never)}>Start a Crew</PrimaryButton>
          <TextButton onPress={() => router.push({ pathname: "/onboarding/join-crew", params: { returnTo: "/match/time" } } as never)}>Join with a code</TextButton>
          <TextButton onPress={continueSolo}>Continue with Just Me</TextButton>
        </View>
      ) : null}
    </AppScreen>
  );
}

function ModeOption({ title, body, icon, tone, selected, onPress }: { title: string; body: string; icon: "user" | "group"; tone: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress} style={({ pressed }) => [styles.option, { backgroundColor: tone }, selected && styles.selected, pressed && styles.pressed]}>
      <View style={styles.icon}><Icon name={icon} size={27} strokeWidth={2.2} /></View>
      <View style={styles.optionCopy}><Text style={styles.optionTitle}>{title}</Text><Text style={styles.optionBody}>{body}</Text></View>
      <Icon name={selected ? "radio-selected" : "radio"} size={26} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.sm },
  hero: { minHeight: 144, flexDirection: "row", alignItems: "flex-end", paddingTop: spacing.xs },
  copy: { flex: 1, gap: spacing.xs, zIndex: 1 },
  title: { ...typography.title, fontSize: 38, lineHeight: 38 },
  compactTitle: { fontSize: 34, lineHeight: 35 },
  body: { ...typography.body, fontSize: 13 },
  options: { gap: spacing.sm },
  option: { minHeight: 104, borderRadius: radius.lg, borderWidth: border.default, borderColor: colors.ink, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  selected: { borderWidth: border.selected, transform: [{ scale: 1.01 }] },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  icon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" },
  optionCopy: { flex: 1, gap: 3 },
  optionTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 18, fontWeight: "900" },
  optionBody: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 11, lineHeight: 15, fontWeight: "700" },
  missingCrew: { marginTop: "auto", gap: spacing.xs, backgroundColor: colors.deepSoft, borderRadius: radius.lg, padding: spacing.lg },
  missingTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 13, textAlign: "center", marginBottom: 2 },
});
