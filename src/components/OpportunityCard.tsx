import { Pressable, StyleSheet, Text, View } from "react-native";
import { Opportunity } from "@/types";
import { colors, fonts, radius, shadow, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface Props {
  opportunity: Opportunity;
  onPress?: () => void;
  best?: boolean;
  selected?: boolean;
  voteCount?: number;
  progress?: number;
  saved?: boolean;
  onToggleSaved?: () => void;
  matchLabel?: string;
}

const iconByOpportunity: Record<string, IconName> = {
  "pack-food": "food-bag",
  "tutor-student": "book",
  "sort-donations": "donation-box",
  "encouragement-notes": "note",
  "care-kits": "gift",
  "walk-dog": "dog",
  "beach-cleanup": "recycle",
  "garden-day": "plant",
  "food-bank-shift": "food-can",
  "drive-senior": "driving",
  "meal-kit-delivery": "meal",
  "design-poster": "design",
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
  matchLabel,
}: Props) {
  const backgroundColor = opportunity.id === "pack-food" ? colors.action : opportunity.id === "tutor-student" ? colors.belle : opportunity.id === "sort-donations" ? colors.deepSoft : cardTone[opportunity.color];

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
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
          <Icon name={iconByOpportunity[opportunity.id] ?? "heart"} size={38} strokeWidth={1.5} />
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
          <Icon name={selected ? "check" : "heart"} size={17} color={selected ? colors.white : colors.ink} strokeWidth={saved ? 2.8 : 1.7} />
        </Pressable>
      </View>

      <View style={styles.metaRow}>
        <Meta icon="duration" text={formatDuration(opportunity.durationMinutes)} />
        <Meta icon="user" text={opportunity.skill === "Just time" ? "Anyone can" : opportunity.skill} />
        <Meta icon="heart" text={opportunity.cause} />
        <Meta icon={opportunity.remote ? "remote" : "location"} text={opportunity.remote ? "Remote" : "In person"} />
      </View>

      {matchLabel ? (
        <View style={styles.matchLine}>
          <Icon name="sparkle" size={14} strokeWidth={2.1} />
          <Text style={styles.matchText}>{matchLabel}</Text>
        </View>
      ) : null}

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

function Meta({ icon, text }: { icon: IconName; text: string }) {
  return <View style={styles.meta}><Icon name={icon} size={12} strokeWidth={1.9} /><Text style={styles.metaText}>{text}</Text></View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.sm,
    borderWidth: 2,
    borderColor: colors.ink,
    gap: spacing.sm,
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
    width: 62,
    height: 62,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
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
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderRadius: radius.pill,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  metaText: {
    fontFamily: fonts.bold,
    color: colors.ink,
    fontSize: 10,
    fontWeight: "800",
  },
  matchLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: "rgba(19,35,27,0.25)",
    paddingTop: spacing.xs,
  },
  matchText: {
    flex: 1,
    fontFamily: fonts.bold,
    color: colors.ink,
    fontSize: 10,
    lineHeight: 14,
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
