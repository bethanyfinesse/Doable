import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface PreferenceCardProps {
  title: string;
  items: string[];
  tone: "purple" | "green";
  icon: string;
  onPress: () => void;
}

export function PreferenceCard({ title, items, tone, icon, onPress }: PreferenceCardProps) {
  const backgroundColor = tone === "purple" ? colors.lavenderSoft : colors.deepSoft;
  const accentColor = tone === "purple" ? colors.belleDeep : colors.deep;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor }, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <View style={[styles.iconBubble, { backgroundColor: accentColor }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <Text style={styles.edit}>Edit</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.items}>
        {(items.length ? items.slice(0, 3) : ["Add preferences"]).map((item) => (
          <View key={item} style={styles.itemRow}>
            <View style={[styles.dot, { backgroundColor: accentColor }]} />
            <Text style={styles.item} numberOfLines={1}>{item}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 154,
    borderRadius: radius.lg,
    borderWidth: 1.3,
    borderColor: colors.grayLight,
    padding: spacing.md,
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.99 }],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconBubble: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: colors.white,
    fontWeight: "900",
    fontSize: 14,
  },
  edit: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontWeight: "800",
    fontSize: 10,
  },
  title: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 15,
  },
  items: {
    gap: 5,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  item: {
    fontFamily: fonts.bold,
    flex: 1,
    color: colors.inkSoft,
    fontSize: 10,
    fontWeight: "700",
  },
});
