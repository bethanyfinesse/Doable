import { Pressable, StyleSheet, Text, View } from "react-native";
import { Icon, IconName } from "@/components/Icon";
import { colors, fonts, radius } from "@/theme/tokens";

interface ContextStripProps {
  items: { icon: IconName; label: string }[];
  onEdit?: () => void;
}

export function ContextStrip({ items, onEdit }: ContextStripProps) {
  return (
    <View style={styles.container}>
      <View style={styles.items}>
        {items.map((item) => (
          <View key={item.label} style={styles.item}>
            <Icon name={item.icon} size={13} strokeWidth={2} />
            <Text style={styles.label} numberOfLines={1}>{item.label}</Text>
          </View>
        ))}
      </View>
      {onEdit ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Edit match filters" hitSlop={8} onPress={onEdit} style={styles.edit}>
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
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.ink,
    backgroundColor: colors.canvas,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  items: { flex: 1, flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8 },
  item: { flexDirection: "row", alignItems: "center", gap: 3, maxWidth: 125 },
  label: { fontFamily: fonts.bold, color: colors.ink, fontSize: 10, fontWeight: "800" },
  edit: { minHeight: 30, borderRadius: 15, backgroundColor: colors.action, paddingHorizontal: 8, flexDirection: "row", gap: 3, alignItems: "center", justifyContent: "center" },
  editLabel: { fontFamily: fonts.strong, color: colors.ink, fontSize: 9, fontWeight: "900" },
});
