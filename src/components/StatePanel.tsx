import { StyleSheet, Text, View } from "react-native";
import { Mascot, MascotPose } from "@/components/Mascot";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { colors, radius, spacing, typography } from "@/theme/tokens";

interface StatePanelProps {
  title: string;
  body: string;
  pose?: MascotPose;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  tone?: "plain" | "pink" | "green" | "purple";
}

const tones = { plain: colors.white, pink: colors.pink, green: colors.deepSoft, purple: colors.lavenderSoft };

export function StatePanel({ title, body, pose = "belle-heart", actionLabel, onAction, secondaryLabel, onSecondary, tone = "plain" }: StatePanelProps) {
  return (
    <View style={[styles.panel, { backgroundColor: tones[tone] }]}>
      <Mascot pose={pose} size={112} />
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      {actionLabel && onAction ? <PrimaryButton small onPress={onAction}>{actionLabel}</PrimaryButton> : null}
      {secondaryLabel && onSecondary ? <OutlineButton onPress={onSecondary}>{secondaryLabel}</OutlineButton> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.lg, alignItems: "center", gap: spacing.sm },
  title: { ...typography.heading, textAlign: "center" },
  body: { ...typography.body, textAlign: "center", fontSize: 13, lineHeight: 18 },
});
