import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { ContextStrip } from "@/components/ContextStrip";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TimingSelector } from "@/components/TimingSelector";
import { useAppContext } from "@/context/AppContext";
import { timingOptions } from "@/data/mockData";
import { colors, spacing, typography } from "@/theme/tokens";

export default function MatchTimingScreen() {
  const router = useRouter();
  const { mode, activeCrew, timeAmount, timing, setTiming } = useAppContext();
  const isCrew = mode === "crew";
  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <MatchFlowHeader step={3} />
      <ContextStrip items={[{ icon: isCrew ? "group" : "user", label: isCrew ? activeCrew?.name ?? "My Crew" : "Just Me" }, { icon: "duration", label: timeAmount === 240 ? "Half day" : `${timeAmount} min` }]} />
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>{isCrew ? "When should we look for matches?" : "When do you want to help?"}</Text>
        <Text style={styles.body}>{isCrew ? "We’ll use your crew’s shared availability." : "Choose a broad window. You can confirm the exact time later."}</Text>
      </View>
      <View style={[styles.timingBlock, { backgroundColor: isCrew ? colors.lavenderSoft : colors.deepSoft }]}>
        <TimingSelector options={isCrew ? timingOptions.crew : timingOptions.solo} selected={timing} onSelect={setTiming} title="" />
        <View style={styles.mascot}><Mascot pose={isCrew ? "together-flag" : "belle-heart"} size={145} /></View>
      </View>
      <View style={styles.action}><PrimaryButton onPress={() => router.push("/match/review" as never)}>Continue</PrimaryButton></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.lg },
  copy: { gap: spacing.xs },
  title: { ...typography.title, fontSize: 37, lineHeight: 38 },
  body: { ...typography.body, fontSize: 13 },
  timingBlock: { minHeight: 255, borderWidth: 2, borderColor: colors.ink, borderRadius: 36, padding: spacing.md, overflow: "hidden" },
  mascot: { flex: 1, alignItems: "center", justifyContent: "flex-end", marginBottom: -28 },
  action: { marginTop: "auto" },
});
