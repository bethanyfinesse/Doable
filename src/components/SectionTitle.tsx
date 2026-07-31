import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "@/theme/tokens";

interface SectionTitleProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionTitle({ title, eyebrow, subtitle, centered = false }: SectionTitleProps) {
  return (
    <View style={[styles.container, centered && styles.centered]}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={[styles.title, centered && styles.centeredText]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, centered && styles.centeredText]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  centered: {
    alignItems: "center",
  },
  centeredText: {
    textAlign: "center",
  },
  eyebrow: {
    ...typography.caption,
    color: colors.deep,
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  title: {
    ...typography.title,
  },
  subtitle: {
    ...typography.body,
    maxWidth: 410,
  },
});
