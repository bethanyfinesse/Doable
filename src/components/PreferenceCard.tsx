import { Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Mascot } from "@/components/Mascot";
import { Icon, IconName } from "@/components/Icon";

interface PreferenceCardProps {
  title: string;
  items: string[];
  tone: "purple" | "green";
  icon: IconName;
  onPress: () => void;
}

export function PreferenceCard({ title, items, tone, icon, onPress }: PreferenceCardProps) {
  const backgroundColor = tone === "purple" ? colors.belle : colors.grow;
  const accentColor = tone === "purple" ? colors.belleDeep : colors.deep;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor }, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <View style={[styles.iconBubble, { backgroundColor: accentColor }]}>
          <Icon name={icon} size={18} color={colors.white} strokeWidth={2.2} />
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
      {tone === "purple" ? <View style={styles.mascot}><Mascot pose="belle-idle" size={62} /></View> : <View style={styles.flower}><Icon name="flower" size={52} /></View>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 154,
    borderRadius: radius.lg,
    borderWidth: border.default,
    borderColor: colors.ink,
    padding: spacing.md,
    gap: spacing.sm,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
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
    paddingLeft: 25,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
  },
  item: {
    fontFamily: fonts.bold,
    flex: 1,
    color: colors.inkSoft,
    fontSize: 10,
    fontWeight: "700",
  },
  mascot: { position: "absolute", left: spacing.xs, bottom: spacing.xs },
  flower: { position: "absolute", right: spacing.xs, bottom: spacing.xs },
});
