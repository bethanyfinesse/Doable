import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { ContextStrip } from "@/components/ContextStrip";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TimeSelector } from "@/components/TimeSelector";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing, typography } from "@/theme/tokens";

export default function MatchTimeScreen() {
  const router = useRouter();
  const { mode, activeCrew, timeAmount, setTimeAmount } = useAppContext();
  const [customOpen, setCustomOpen] = useState(false);
  const chooseCustom = (minutes: number) => { setTimeAmount(minutes); setCustomOpen(false); };
  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <MatchFlowHeader step={2} />
      <ContextStrip items={[{ icon: mode === "solo" ? "user" : "group", label: mode === "solo" ? "Just Me" : activeCrew?.name ?? "My Crew" }]} />
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>How much time{`\n`}do you have?</Text>
        <Text style={styles.body}>Small windows count. Pick what fits today.</Text>
      </View>
      <View style={styles.timeBlock}>
        <TimeSelector selection={timeAmount} onSelect={setTimeAmount} onCustomPress={() => setCustomOpen(true)} showLabel={false} />
        <View style={styles.mascot}><Mascot pose="dooey-stopwatch" size={155} /></View>
      </View>
      <View style={styles.action}><PrimaryButton onPress={() => router.push("/match/timing" as never)}>Continue</PrimaryButton></View>
      <Modal visible={customOpen} transparent animationType="fade" onRequestClose={() => setCustomOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setCustomOpen(false)}>
          <Pressable accessibilityRole="none" style={styles.sheet} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.sheetTitle}>Choose a custom time</Text>
            <Text style={styles.sheetBody}>Pick the closest amount. You can confirm exact timing later.</Text>
            <View style={styles.customOptions}>
              {[90, 120, 180].map((minutes) => (
                <Pressable key={minutes} accessibilityRole="radio" accessibilityState={{ selected: timeAmount === minutes }} onPress={() => chooseCustom(minutes)} style={[styles.customOption, timeAmount === minutes && styles.customSelected]}>
                  <Text style={styles.customLabel}>{minutes < 120 ? "90 min" : `${minutes / 60} hours`}</Text>
                  <Icon name={timeAmount === minutes ? "radio-selected" : "radio"} size={20} />
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg, paddingBottom: spacing.lg },
  copy: { gap: spacing.xs },
  title: { ...typography.title, fontSize: 39, lineHeight: 39 },
  body: { ...typography.body, fontSize: 13 },
  timeBlock: { minHeight: 280, backgroundColor: colors.sun, borderWidth: 2, borderColor: colors.ink, borderRadius: 36, padding: spacing.md, paddingTop: spacing.lg, overflow: "hidden" },
  mascot: { flex: 1, alignItems: "center", justifyContent: "flex-end", marginBottom: -24 },
  action: { marginTop: "auto" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(19,35,27,0.45)", justifyContent: "flex-end", alignItems: "center" },
  sheet: { width: "100%", maxWidth: 430, backgroundColor: colors.canvas, borderTopLeftRadius: 32, borderTopRightRadius: 32, borderWidth: 2, borderColor: colors.ink, padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.sm },
  sheetTitle: { ...typography.heading, fontSize: 22 },
  sheetBody: { ...typography.body, fontSize: 12, lineHeight: 17 },
  customOptions: { gap: spacing.xs },
  customOption: { minHeight: 52, borderRadius: 18, borderWidth: 1.5, borderColor: colors.ink, backgroundColor: colors.lavenderSoft, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  customSelected: { backgroundColor: colors.action, borderWidth: 3 },
  customLabel: { color: colors.ink, fontSize: 14, fontWeight: "900" },
});
