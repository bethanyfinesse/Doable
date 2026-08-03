import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface InlineAlertProps {
  title: string;
  children?: ReactNode;
  tone?: "info" | "success" | "error";
}

const tones = {
  info: { background: colors.lavenderSoft, accent: colors.belleDeep, icon: "info" as IconName },
  success: { background: colors.deepSoft, accent: colors.deep, icon: "check" as IconName },
  error: { background: colors.blush, accent: colors.red, icon: "alert" as IconName },
};

export function InlineAlert({ title, children, tone = "info" }: InlineAlertProps) {
  const palette = tones[tone];
  return (
    <View accessibilityRole={tone === "error" ? "alert" : undefined} style={[styles.container, { backgroundColor: palette.background }]}> 
      <View style={[styles.icon, { backgroundColor: palette.accent }]}><Icon name={palette.icon} size={15} color={colors.white} strokeWidth={2.2} /></View>
      <View style={styles.copy}><Text style={styles.title}>{title}</Text>{children ? <Text style={styles.body}>{children}</Text> : null}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: radius.md, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  icon: { width: 28, height: 28, borderRadius: radius.pill, alignItems: "center", justifyContent: "center" },
  copy: { flex: 1 },
  title: { color: colors.ink, fontFamily: fonts.strong, fontSize: 12 },
  body: { color: colors.inkSoft, fontFamily: fonts.body, fontSize: 10, lineHeight: 14, marginTop: 2 },
});
