import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { ContextStrip } from "@/components/ContextStrip";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TimingSelector } from "@/components/TimingSelector";
import { useAppContext } from "@/context/AppContext";
import { timingOptions } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatDuration } from "@/utils/formatters";

export default function MatchTimingScreen() {
  const router = useRouter();
  const { mode, activeCrew, timeAmount, timing, setTiming } = useAppContext();
  const { height, width } = useWindowDimensions();
  const compact = width < 360 || height < 740;
  const isCrew = mode === "crew";
  return (
    <AppScreen
      contentStyle={styles.screen}
      footer={<PrimaryButton onPress={() => router.push("/match/review" as never)}>Continue</PrimaryButton>}
    >
      <MatchFlowHeader step={3} />
      <ContextStrip items={[{ icon: isCrew ? "group" : "user", label: isCrew ? activeCrew?.name ?? "My Crew" : "Just Me" }, { icon: "duration", label: formatDuration(timeAmount) }]} />
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={[styles.title, compact && styles.compactTitle]}>{isCrew ? "When should we look for matches?" : "When do you want to help?"}</Text>
        <Text style={styles.body}>{isCrew ? "We’ll use your crew’s shared availability." : "Choose a broad window. You can confirm the exact time later."}</Text>
      </View>
      <View style={[styles.timingBlock, { backgroundColor: isCrew ? colors.lavenderSoft : colors.deepSoft }]}>
        <TimingSelector options={isCrew ? timingOptions.crew : timingOptions.solo} selected={timing} onSelect={setTiming} title="" />
        <View style={[styles.mascotStage, compact && styles.compactMascotStage]}>
          <Mascot pose={isCrew ? "together-flag" : "belle-heart"} size={compact ? 96 : 112} />
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.md, paddingBottom: spacing.sm },
  copy: { gap: spacing.xs },
  title: { ...typography.title, fontSize: 37, lineHeight: 38 },
  compactTitle: { fontSize: 33, lineHeight: 34 },
  body: { ...typography.body, fontSize: 13 },
  timingBlock: { borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
  mascotStage: { minHeight: 114, alignItems: "flex-end", justifyContent: "center", paddingRight: spacing.md },
  compactMascotStage: { minHeight: 98 },
});
