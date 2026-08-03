import { Pressable, StyleSheet, Text, View } from "react-native";
import { Icon, IconName } from "@/components/Icon";
import { border, colors, control, fonts, interaction, radius } from "@/theme/tokens";

interface ContextStripProps {
  items: { icon: IconName; label: string }[];
  onEdit?: () => void;
}

export function ContextStrip({ items, onEdit }: ContextStripProps) {
  return (
    <View accessibilityLabel={`Previous choices: ${items.map((item) => item.label).join(", ")}`} style={styles.container}>
      <Text style={styles.eyebrow}>Your picks</Text>
      <View style={styles.items}>
        {items.map((item, index) => (
          <View key={`${item.label}-${index}`} style={styles.item}>
            {index > 0 ? <Text style={styles.separator}>·</Text> : null}
            <Icon name={item.icon} size={13} strokeWidth={2} />
            <Text style={styles.label} numberOfLines={1}>{item.label}</Text>
          </View>
        ))}
      </View>
      {onEdit ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Edit match filters" hitSlop={8} onPress={onEdit} style={({ pressed }) => [styles.edit, pressed && styles.pressed]}>
          <Text style={styles.editLabel}>Change</Text>
          <Icon name="edit" size={15} strokeWidth={2} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    borderBottomWidth: border.hairline,
    borderBottomColor: colors.ink,
    backgroundColor: colors.transparent,
    paddingHorizontal: 0,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  eyebrow: { fontFamily: fonts.strong, color: colors.inkSoft, fontSize: 8, fontWeight: "900", letterSpacing: 0.55, textTransform: "uppercase" },
  items: { flex: 1, flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 4 },
  item: { flexDirection: "row", alignItems: "center", gap: 4, maxWidth: 145 },
  separator: { fontFamily: fonts.strong, color: colors.inkSoft, fontSize: 12, marginRight: 1 },
  label: { fontFamily: fonts.strong, color: colors.ink, fontSize: 11, fontWeight: "900" },
  edit: { minHeight: control.minTouch, borderRadius: radius.pill, backgroundColor: colors.action, paddingHorizontal: 10, flexDirection: "row", gap: 3, alignItems: "center", justifyContent: "center" },
  editLabel: { fontFamily: fonts.strong, color: colors.ink, fontSize: 9, fontWeight: "900" },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
});
