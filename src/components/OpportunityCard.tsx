import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Opportunity } from "@/types";
import { border, colors, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";
import { formatDuration } from "@/utils/formatters";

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
        !onPress && styles.staticCard,
        best && styles.featured,
        selected && styles.highlighted,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconWrap, best && styles.featuredIcon]}>
          <Icon name={iconByOpportunity[opportunity.id] ?? "heart"} size={38} strokeWidth={1.5} />
        </View>
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, best && styles.featuredTitle]} numberOfLines={2}>{opportunity.title}</Text>
            {best ? <Text style={styles.bestBadge}>Best match</Text> : null}
          </View>
          <Text style={styles.subtitle}>{opportunity.organization}</Text>
        </View>
        {selected ? (
          <View accessibilityLabel="Selected" style={[styles.selection, styles.selectionActive]}>
            <Icon name="check" size={17} color={colors.white} strokeWidth={2.4} />
          </View>
        ) : onToggleSaved ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={saved ? `Remove ${opportunity.title} from saved opportunities` : `Save ${opportunity.title}`}
            accessibilityState={{ selected: saved }}
            hitSlop={8}
            onPress={(event) => {
              event.stopPropagation();
              onToggleSaved();
            }}
            style={({ pressed }) => [styles.selection, saved && styles.saved, pressed && styles.selectionPressed]}
          >
            <Icon name="heart" size={17} color={saved ? colors.actionPressed : colors.ink} strokeWidth={saved ? 2.8 : 1.7} />
          </Pressable>
        ) : null}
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
    borderWidth: 0,
    gap: spacing.sm,
  },
  featured: {
    padding: spacing.md,
    marginBottom: spacing.xxs,
    minHeight: 174,
  },
  highlighted: {
    borderColor: colors.ink,
    borderWidth: border.selected,
  },
  staticCard: { ...Platform.select({ web: { boxShadow: "none" }, default: { elevation: 0, shadowOpacity: 0 } }) },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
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
    borderWidth: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredIcon: {
    width: 74,
    height: 74,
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
  featuredTitle: {
    fontSize: 21,
    lineHeight: 24,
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
    borderWidth: border.hairline,
    borderColor: colors.grayLight,
  },
  selectionActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  saved: { borderWidth: border.selected, borderColor: colors.ink, backgroundColor: colors.blush },
  selectionPressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingRight: 7,
    paddingVertical: 2,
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
    borderTopWidth: border.hairline,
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
    borderWidth: border.hairline,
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
