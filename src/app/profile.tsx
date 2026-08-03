import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { OpportunityCard } from "@/components/OpportunityCard";
import { StatePanel } from "@/components/StatePanel";
import { StatCard } from "@/components/StatCard";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { getOpportunityById } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function ProfileScreen() {
  const router = useRouter();
  const { name, hours, tasks, bookings, activeCrew, savedOpportunityIds, toggleSavedOpportunity } = useAppContext();
  const bookingOpportunities = bookings
    .slice(-3)
    .reverse()
    .map((booking) => getOpportunityById(booking.opportunityId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const savedOpportunities = savedOpportunityIds
    .map((id) => getOpportunityById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <AppScreen footer={<BottomNav />} contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="small" />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open settings"
          onPress={() => router.push({ pathname: "/settings" } as any)}
          style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}
        >
          <Icon name="settings" size={19} />
        </Pressable>
      </View>

      <View style={styles.profileHeader}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(name || "J").charAt(0).toUpperCase()}</Text></View>
        <View style={styles.profileCopy}>
          <Text style={styles.name}>{name || "Jordan Lee"}</Text>
          <Text style={styles.member}>Doable member · Making time count</Text>
        </View>
      </View>

      <View style={styles.impactBanner}>
        <View style={styles.impactCopy}>
          <Text style={styles.impactEyebrow}>Your ripple effect</Text>
          <Text style={styles.impactTitle}>{tasks ? "Small time adds up." : "Your first ripple starts here."}</Text>
          <Text style={styles.impactBody}>{tasks ? "You’re building a steady habit of helping — one doable moment at a time." : "Book something that fits your day. We’ll keep track of every bit of good you do."}</Text>
        </View>
        <Icon name="sparkle" size={52} color={colors.sun} strokeWidth={1.7} />
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Total hours given" value={`${hours}`} icon="duration" tone="purple" />
        <StatCard label="Tasks completed" value={`${tasks}`} icon="check" tone="pink" />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent activity</Text>
      </View>
      {bookingOpportunities.length ? (
        <View style={styles.activityList}>
          {bookingOpportunities.map((item) => (
            <OpportunityCard key={item.id} opportunity={item} onPress={() => router.push({ pathname: `/opportunity/${item.id}` } as any)} />
          ))}
        </View>
      ) : (
        <StatePanel
          title="No activity yet"
          body="Your completed and upcoming commitments will appear here after your first booking."
          pose="dooey-stopwatch"
          tone="green"
          actionLabel="Find another way to help"
          onAction={() => router.push({ pathname: "/home" } as any)}
        />
      )}

      {savedOpportunities.length ? (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Saved for later</Text>
            <Text style={styles.savedCount}>{savedOpportunities.length}</Text>
          </View>
          <View style={styles.activityList}>
            {savedOpportunities.map((item) => (
              <OpportunityCard
                key={item.id}
                opportunity={item}
                saved
                onToggleSaved={() => toggleSavedOpportunity(item.id)}
                onPress={() => router.push({ pathname: `/opportunity/${item.id}` } as any)}
              />
            ))}
          </View>
        </>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={activeCrew ? `Open ${activeCrew.name} crew options` : "Start your first crew"}
        onPress={() => router.push({ pathname: activeCrew ? "/home" : "/onboarding/create-crew" } as any)}
        style={({ pressed }) => [styles.crewCard, pressed && styles.pressed]}
      >
        <View style={styles.crewIcon}><Icon name="group" size={23} /></View>
        <View style={styles.crewCopy}>
          <Text style={styles.crewLabel}>Crew activity</Text>
          <Text style={styles.crewName}>{activeCrew?.name ?? "Start your first crew"}</Text>
          <Text style={styles.crewMeta}>{activeCrew ? `${activeCrew.members.length} members · 2 shared tasks` : "Invite friends and make plans without the group chat."}</Text>
        </View>
        <Icon name="chevron-right" size={20} />
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  topBar: { minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  settingsButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.white, borderWidth: 1.3, borderColor: colors.grayLight, alignItems: "center", justifyContent: "center" },
  settingsIcon: { color: colors.ink, fontSize: 18 },
  pressed: { opacity: 0.65, transform: [{ scale: 0.97 }] },
  profileHeader: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.lavender, borderWidth: 2, borderColor: colors.ink, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.ink, fontSize: 26, fontWeight: "900" },
  profileCopy: { flex: 1, gap: 3 },
  name: { ...typography.heading, fontSize: 23 },
  member: { color: colors.gray, fontSize: 11, fontWeight: "700" },
  statsRow: { flexDirection: "row", gap: spacing.sm },
  impactBanner: { backgroundColor: colors.deep, borderRadius: radius.lg, padding: spacing.lg, flexDirection: "row", alignItems: "center", overflow: "hidden" },
  impactCopy: { flex: 1, gap: 4 },
  impactEyebrow: { color: colors.grow, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7 },
  impactTitle: { color: colors.white, fontSize: 21, fontWeight: "900" },
  impactBody: { color: colors.deepSoft, fontSize: 11, lineHeight: 16, fontWeight: "600" },
  impactIcon: { color: colors.sun, fontSize: 52, fontWeight: "900", marginLeft: spacing.md },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { color: colors.ink, fontSize: 19, fontWeight: "900" },
  savedCount: { minWidth: 26, height: 26, borderRadius: 13, overflow: "hidden", backgroundColor: colors.pink, color: colors.ink, textAlign: "center", lineHeight: 26, fontSize: 11, fontWeight: "900" },
  activityList: { gap: spacing.sm },
  crewCard: { backgroundColor: colors.lavenderSoft, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.grayLight, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  crewIcon: { width: 44, height: 44, borderRadius: radius.md, backgroundColor: colors.belle, alignItems: "center", justifyContent: "center" },
  crewIconText: { color: colors.ink, fontSize: 12, fontWeight: "900" },
  crewCopy: { flex: 1 },
  crewLabel: { color: colors.belleDeep, fontSize: 9, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.6 },
  crewName: { color: colors.ink, fontSize: 15, fontWeight: "900", marginTop: 2 },
  crewMeta: { color: colors.inkSoft, fontSize: 10, lineHeight: 14, fontWeight: "600", marginTop: 2 },
  chevron: { color: colors.ink, fontSize: 25, fontWeight: "900" },
});
