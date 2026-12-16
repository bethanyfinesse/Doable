import { Pressable, View, Text, StyleSheet } from "react-native";
import { Opportunity } from "@/types";
import { colors, radius, spacing } from "@/theme/tokens";

interface Props {
  opportunity: Opportunity;
  onPress: () => void;
  best?: boolean;
}

export function OpportunityCard({ opportunity, onPress, best }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {best ? <Text style={styles.badge}>Best match</Text> : null}
      <View style={styles.row}>
        <View
          style={[
            styles.icon,
            { backgroundColor: colors[opportunity.color] ?? colors.dooey },
          ]}
        />
        <View style={styles.info}>
          <Text style={styles.title}>{opportunity.title}</Text>
          <Text style={styles.subtitle}>{opportunity.organization}</Text>
        </View>
      </View>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{opportunity.durationMinutes} min</Text>
        <Text style={styles.meta}>{opportunity.skill}</Text>
        <Text style={styles.meta}>{opportunity.cause}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.ink,
    marginBottom: spacing.md,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.pink,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginBottom: spacing.sm,
    fontWeight: "700",
    color: colors.ink,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: "800",
    fontSize: 16,
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  meta: {
    color: colors.ink,
    fontWeight: "700",
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    fontSize: 12,
  },
});
