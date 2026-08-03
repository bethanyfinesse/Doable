import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Icon, IconName } from "@/components/Icon";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts, radius, spacing, typography } from "@/theme/tokens";

export default function MatchReviewScreen() {
  const router = useRouter();
  const [finding, setFinding] = useState(false);
  const { mode, activeCrew, timeAmount, timing, skills, causes, locationPreference, markMatchSearchStarted } = useAppContext();
  const findMatches = () => {
    if (finding) return;
    setFinding(true);
    setTimeout(() => {
      markMatchSearchStarted();
      router.push((mode === "solo" ? "/solo/matches" : "/crew/matches") as never);
    }, 320);
  };
  const timingLabel = timing.replace(/-/g, " ");
  const skillLabel = skills.length ? skills.slice(0, 3).join(", ") : "Anyone can help";
  const causeLabel = causes.length ? causes.slice(0, 3).join(", ") : "Where help is needed";

  return (
    <AppScreen contentStyle={styles.screen}>
      <MatchFlowHeader step={4} />
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>Here’s what{`\n`}we’ll match with.</Text>
        <Text style={styles.body}>Everything stays editable. Nothing here blocks you from helping.</Text>
      </View>
      <View style={styles.summary}>
        <SummaryRow icon={mode === "solo" ? "user" : "group"} label="Helping as" value={mode === "solo" ? "Just Me" : activeCrew?.name ?? "My Crew"} onPress={() => router.push("/match/mode" as never)} />
        <SummaryRow icon="duration" label="Time" value={timeAmount === 240 ? "Half day" : `${timeAmount} minutes`} onPress={() => router.push("/match/time" as never)} />
        <SummaryRow icon="calendar" label="When" value={timingLabel} onPress={() => router.push("/match/timing" as never)} />
        <SummaryRow icon="sparkle" label="Skills" value={skillLabel} />
        <SummaryRow icon="heart" label="Causes" value={causeLabel} />
        <SummaryRow icon={locationPreference === "remote" ? "remote" : "location"} label="Where" value={locationPreference === "either" ? "Nearby and remote" : locationPreference === "nearby" ? "Nearby first" : "Remote first"} />
      </View>
      {!skills.length || !causes.length ? <View style={styles.anyone}><Icon name="heart" size={18} /><Text style={styles.anyoneText}>We’ll include opportunities anyone can do.</Text></View> : null}
      <View style={styles.actions}>
        <PrimaryButton loading={finding} disabled={finding} onPress={findMatches}>{finding ? "Finding matches" : "Find my matches"}</PrimaryButton>
        <Pressable onPress={() => router.push({ pathname: "/onboarding/skills", params: { returnTo: "/match/review" } } as never)} style={styles.editPreferences}><Text style={styles.editText}>Edit preferences</Text></Pressable>
      </View>
    </AppScreen>
  );
}

function SummaryRow({ icon, label, value, onPress }: { icon: IconName; label: string; value: string; onPress?: () => void }) {
  const content = <><View style={styles.summaryIcon}><Icon name={icon} size={18} /></View><View style={styles.summaryCopy}><Text style={styles.summaryLabel}>{label}</Text><Text style={styles.summaryValue} numberOfLines={2}>{value}</Text></View>{onPress ? <Icon name="edit" size={16} /> : null}</>;
  return onPress ? <Pressable onPress={onPress} style={styles.row}>{content}</Pressable> : <View style={styles.row}>{content}</View>;
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  copy: { gap: spacing.xs },
  title: { ...typography.title, fontSize: 39, lineHeight: 39 },
  body: { ...typography.body, fontSize: 13 },
  summary: { backgroundColor: colors.lavenderSoft, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink, paddingHorizontal: spacing.md },
  row: { minHeight: 58, borderTopWidth: 1, borderTopColor: "rgba(19,35,27,0.18)", flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xs },
  summaryIcon: { width: 34, height: 34, borderRadius: radius.sm, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" },
  summaryCopy: { flex: 1 },
  summaryLabel: { fontFamily: fonts.bold, color: colors.inkSoft, fontSize: 9, textTransform: "uppercase", fontWeight: "900", letterSpacing: 0.5 },
  summaryValue: { fontFamily: fonts.strong, color: colors.ink, fontSize: 13, fontWeight: "900", marginTop: 2, textTransform: "capitalize" },
  anyone: { backgroundColor: colors.deepSoft, borderRadius: radius.md, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.xs },
  anyoneText: { flex: 1, fontFamily: fonts.bold, color: colors.ink, fontSize: 11, fontWeight: "800" },
  actions: { marginTop: "auto", gap: 4 },
  editPreferences: { minHeight: 42, alignItems: "center", justifyContent: "center" },
  editText: { fontFamily: fonts.strong, color: colors.ink, fontSize: 12, textDecorationLine: "underline" },
});
