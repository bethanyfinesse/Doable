import { Pressable, StyleSheet, Text, View } from "react-native";
import { Opportunity } from "@/types";
import { colors, fonts, radius, shadow, spacing } from "@/theme/tokens";

interface Props {
  opportunity: Opportunity;
  onPress: () => void;
  best?: boolean;
  selected?: boolean;
  voteCount?: number;
  progress?: number;
  saved?: boolean;
  onToggleSaved?: () => void;
}

const iconByOpportunity: Record<string, string> = {
  "pack-food": "🛍",
  "tutor-student": "📖",
  "sort-donations": "📦",
  "encouragement-notes": "✉",
  "care-kits": "🎁",
  "walk-dog": "🐾",
  "beach-cleanup": "♻",
  "garden-day": "🌱",
  "food-bank-shift": "🥫",
  "drive-senior": "🚗",
  "meal-kit-delivery": "🍱",
  "design-poster": "✎",
};

const cardTone = {
  dooey: colors.pink,
  belle: colors.lavenderSoft,
  sun: "#FFF5C7",
  grow: colors.deepSoft,
  pink: "#FFE6EF",
};

function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  if (minutes === 60) return "1 hour";
  if (minutes % 60 === 0) return `${minutes / 60} hours`;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export function OpportunityCard({
  opportunity,
  onPress,
  best = false,
  selected = false,
  voteCount,
  progress,
  saved = false,
  onToggleSaved,
}: Props) {
  const backgroundColor = cardTone[opportunity.color];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor },
        (best || selected) && styles.highlighted,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{iconByOpportunity[opportunity.id] ?? "♥"}</Text>
        </View>
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={2}>{opportunity.title}</Text>
            {best ? <Text style={styles.bestBadge}>Best match</Text> : null}
          </View>
          <Text style={styles.subtitle}>{opportunity.organization}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? `Remove ${opportunity.title} from saved opportunities` : `Save ${opportunity.title}`}
          disabled={!onToggleSaved || selected}
          hitSlop={8}
          onPress={(event) => {
            event.stopPropagation();
            onToggleSaved?.();
          }}
          style={[styles.selection, selected && styles.selectionActive]}
        >
          {selected ? <Text style={styles.selectionCheck}>✓</Text> : <Text style={styles.heart}>{saved ? "♥" : "♡"}</Text>}
        </Pressable>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>◷ {formatDuration(opportunity.durationMinutes)}</Text>
        <Text style={styles.meta}>● {opportunity.skill === "Just time" ? "Anyone can" : opportunity.skill}</Text>
        <Text style={styles.meta}>♥ {opportunity.cause}</Text>
        <Text style={styles.meta}>{opportunity.remote ? "⌂ Remote" : "⌖ In person"}</Text>
      </View>

      {typeof progress === "number" ? (
        <View style={styles.voteArea}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.max(4, Math.min(100, progress))}%` }]} />
          </View>
          <Text style={styles.voteCount}>{voteCount ?? 0} {(voteCount ?? 0) === 1 ? "vote" : "votes"}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.ink,
    gap: spacing.md,
    ...shadow.card,
  },
  highlighted: {
    borderColor: colors.ink,
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.992 }],
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  iconWrap: {
    width: 58,
    height: 58,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 27,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    gap: 4,
  },
  title: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 17,
    lineHeight: 20,
  },
  subtitle: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontWeight: "700",
    fontSize: 12,
    marginTop: 3,
  },
  bestBadge: {
    fontFamily: fonts.strong,
    alignSelf: "flex-start",
    backgroundColor: colors.sun,
    color: colors.ink,
    borderRadius: radius.pill,
    overflow: "hidden",
    paddingHorizontal: 7,
    paddingVertical: 2,
    fontSize: 9,
    fontWeight: "900",
  },
  selection: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  selectionActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  selectionCheck: {
    fontFamily: fonts.strong,
    color: colors.white,
    fontWeight: "900",
  },
  heart: {
    color: colors.ink,
    fontSize: 18,
    lineHeight: 19,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  meta: {
    fontFamily: fonts.bold,
    color: colors.ink,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderRadius: radius.pill,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 10,
    fontWeight: "800",
  },
  voteArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  progressTrack: {
    flex: 1,
    height: 9,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.85)",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.ink,
  },
  progressFill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.belleDeep,
  },
  voteCount: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 11,
    fontWeight: "900",
  },
});
