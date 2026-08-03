import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { ContextStrip } from "@/components/ContextStrip";
import { Icon } from "@/components/Icon";
import { Mascot } from "@/components/Mascot";
import { MatchFlowHeader } from "@/components/MatchFlowHeader";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TimeSelector } from "@/components/TimeSelector";
import { useAppContext } from "@/context/AppContext";
import { border, colors, interaction, radius, spacing, typography } from "@/theme/tokens";
import { formatDuration } from "@/utils/formatters";

export default function MatchTimeScreen() {
  const router = useRouter();
  const { mode, activeCrew, timeAmount, setTimeAmount } = useAppContext();
  const { height, width } = useWindowDimensions();
  const compact = width < 360 || height < 740;
  const [customOpen, setCustomOpen] = useState(false);
  const chooseCustom = (minutes: number) => { setTimeAmount(minutes); setCustomOpen(false); };
  return (
    <AppScreen
      contentStyle={styles.screen}
      footer={<PrimaryButton onPress={() => router.push("/match/timing" as never)}>Continue</PrimaryButton>}
    >
      <MatchFlowHeader step={2} />
      <ContextStrip items={[{ icon: mode === "solo" ? "user" : "group", label: mode === "solo" ? "Just Me" : activeCrew?.name ?? "My Crew" }]} />
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={[styles.title, compact && styles.compactTitle]}>How much time{`\n`}do you have?</Text>
        <Text style={styles.body}>Small windows count. Pick what fits today.</Text>
      </View>
      <View style={styles.timeBlock}>
        <TimeSelector selection={timeAmount} onSelect={setTimeAmount} onCustomPress={() => setCustomOpen(true)} showLabel={false} />
        <View style={[styles.mascotStage, compact && styles.compactMascotStage]}>
          <View style={styles.mascotBackdrop} />
          <Mascot pose="dooey-stopwatch" size={compact ? 120 : 140} />
        </View>
      </View>
      <Modal visible={customOpen} transparent animationType="fade" onRequestClose={() => setCustomOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setCustomOpen(false)}>
          <Pressable accessibilityRole="none" style={styles.sheet} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.sheetTitle}>Choose a custom time</Text>
            <Text style={styles.sheetBody}>Pick the closest amount. You can confirm exact timing later.</Text>
            <View style={styles.customOptions}>
              {[90, 120, 180].map((minutes) => (
                <Pressable key={minutes} accessibilityRole="radio" accessibilityState={{ selected: timeAmount === minutes }} onPress={() => chooseCustom(minutes)} style={({ pressed }) => [styles.customOption, timeAmount === minutes && styles.customSelected, pressed && styles.customPressed]}>
                  <Text style={styles.customLabel}>{formatDuration(minutes)}</Text>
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
  screen: { gap: spacing.md, paddingBottom: spacing.sm },
  copy: { gap: spacing.xs },
  title: { ...typography.title, fontSize: 39, lineHeight: 39 },
  compactTitle: { fontSize: 34, lineHeight: 35 },
  body: { ...typography.body, fontSize: 13 },
  timeBlock: { backgroundColor: colors.sun, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
  mascotStage: { minHeight: 146, alignItems: "flex-end", justifyContent: "flex-end", position: "relative", paddingRight: spacing.md },
  compactMascotStage: { minHeight: 124 },
  mascotBackdrop: { position: "absolute", right: 0, bottom: spacing.xxs, width: 190, height: 104, borderRadius: radius.pill, backgroundColor: colors.dooeySoft, opacity: 0.55 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(19,35,27,0.45)", justifyContent: "flex-end", alignItems: "center" },
  sheet: { width: "100%", maxWidth: 430, backgroundColor: colors.canvas, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, borderWidth: border.selected, borderColor: colors.ink, padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.sm },
  sheetTitle: { ...typography.heading, fontSize: 22 },
  sheetBody: { ...typography.body, fontSize: 12, lineHeight: 17 },
  customOptions: { gap: spacing.xs },
  customOption: { minHeight: 52, borderRadius: radius.md, borderWidth: border.default, borderColor: colors.ink, backgroundColor: colors.lavenderSoft, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  customSelected: { backgroundColor: colors.action, borderWidth: border.selected },
  customPressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  customLabel: { color: colors.ink, fontSize: 14, fontWeight: "900" },
});
