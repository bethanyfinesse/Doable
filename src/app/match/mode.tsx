import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts, radius, spacing, typography } from "@/theme/tokens";
import { Mode } from "@/types";

export default function MatchModeScreen() {
  const router = useRouter();
  const { mode, setMode, activeCrew } = useAppContext();
  const choose = (value: Mode) => setMode(value);
  const continueSolo = () => { setMode("solo"); router.push("/match/time" as never); };

  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <MatchFlowHeader step={1} />
      <View style={styles.hero}>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={styles.title}>How do you{`\n`}want to help?</Text>
          <Text style={styles.body}>Choose the context for this search.</Text>
        </View>
        <Mascot pose={mode === "solo" ? "dooey-wave" : "together-wave"} size={118} />
      </View>

      <View accessibilityRole="radiogroup" style={styles.options}>
        <ModeOption title="Just Me" body="Find something that fits your time." icon="user" tone={colors.action} selected={mode === "solo"} onPress={() => choose("solo")} />
        <ModeOption title={activeCrew?.name ?? "My Crew"} body={activeCrew ? `${activeCrew.members.length} people · vote together` : "Create or join a crew to match together."} icon="group" tone={colors.belle} selected={mode === "crew"} onPress={() => choose("crew")} />
      </View>

      {mode === "crew" && !activeCrew ? (
        <View style={styles.missingCrew}>
          <Text style={styles.missingTitle}>You need a crew for this search.</Text>
          <OutlineButton icon="group" onPress={() => router.push({ pathname: "/onboarding/create-crew", params: { returnTo: "/match/time" } } as never)}>Start a Crew</OutlineButton>
          <OutlineButton icon="code" onPress={() => router.push({ pathname: "/onboarding/join-crew", params: { returnTo: "/match/time" } } as never)}>Join a Crew</OutlineButton>
          <Pressable onPress={continueSolo} style={styles.textAction}><Text style={styles.textActionLabel}>Continue with Just Me</Text></Pressable>
        </View>
      ) : (
        <View style={styles.action}><PrimaryButton onPress={() => router.push("/match/time" as never)}>Continue</PrimaryButton></View>
      )}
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
  screen: { gap: spacing.lg, paddingBottom: spacing.lg },
  hero: { minHeight: 165, flexDirection: "row", alignItems: "flex-end", overflow: "hidden" },
  copy: { flex: 1, gap: spacing.xs, zIndex: 1 },
  title: { ...typography.title, fontSize: 38, lineHeight: 38 },
  body: { ...typography.body, fontSize: 13 },
  options: { gap: spacing.sm },
  option: { minHeight: 104, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  selected: { borderWidth: 3, transform: [{ scale: 1.01 }] },
  pressed: { opacity: 0.75 },
  icon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" },
  optionCopy: { flex: 1, gap: 3 },
  optionTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 18, fontWeight: "900" },
  optionBody: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 11, lineHeight: 15, fontWeight: "700" },
  action: { marginTop: "auto" },
  missingCrew: { marginTop: "auto", gap: spacing.xs, backgroundColor: colors.deepSoft, borderWidth: 1.5, borderColor: colors.ink, borderRadius: radius.lg, padding: spacing.sm },
  missingTitle: { fontFamily: fonts.strong, color: colors.ink, fontSize: 13, textAlign: "center", marginBottom: 2 },
  textAction: { minHeight: 40, alignItems: "center", justifyContent: "center" },
  textActionLabel: { fontFamily: fonts.strong, color: colors.ink, fontSize: 12, textDecorationLine: "underline" },
});
