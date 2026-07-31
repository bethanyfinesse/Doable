import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { Mascot } from "@/components/Mascot";
import { PreferenceCard } from "@/components/PreferenceCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SegmentedToggle } from "@/components/SegmentedToggle";
import { TimeSelector } from "@/components/TimeSelector";
import { TimingSelector } from "@/components/TimingSelector";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { timingOptions } from "@/data/mockData";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function HomeScreen() {
  const router = useRouter();
  const {
    mode,
    setMode,
    timeAmount,
    setTimeAmount,
    timing,
    setTiming,
    skills,
    causes,
    activeCrew,
  } = useAppContext();

  const showMatches = () => {
    if (mode === "crew" && !activeCrew) {
      router.push({ pathname: "/onboarding/create-crew" } as any);
      return;
    }
    router.push({ pathname: mode === "solo" ? "/solo/matches" : "/crew/matches" } as any);
  };

  return (
    <AppScreen footer={<BottomNav />} contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="medium" centered />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => router.push({ pathname: "/profile" } as any)}
          style={({ pressed }) => [styles.profileButton, pressed && styles.pressed]}
        >
          <Icon name="profile" size={22} strokeWidth={2.2} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.burst}><Icon name="burst" size={38} color={colors.action} strokeWidth={2.5} /></View>
        <View style={styles.heroCopy}>
          <Text style={styles.title}>Ready to help?</Text>
          <Text style={styles.subtitle}>
            You’ve got time. We’ll find the right way to put it to good use.
          </Text>
        </View>
        <View style={styles.mascotWrap}>
          <Mascot pose={mode === "solo" ? "dooey-wave" : "together-wave"} size={mode === "solo" ? 145 : 120} />
        </View>
      </View>

      <SegmentedToggle
        options={[
          { label: "Just Me", value: "solo", icon: "user" as const },
          { label: activeCrew ? activeCrew.name : "My Crew", value: "crew", icon: "group" as const },
        ]}
        value={mode}
        onChange={(value) => setMode(value as "solo" | "crew")}
      />

      <View style={styles.timeCard}>
        <TimeSelector selection={timeAmount} onSelect={setTimeAmount} />
      </View>

      <View style={styles.preferencesRow}>
        <PreferenceCard
          title="Best at"
          items={skills}
          tone="purple"
          icon="sparkle"
          onPress={() => router.push({ pathname: "/onboarding/skills" } as any)}
        />
        <PreferenceCard
          title="Cares about"
          items={causes}
          tone="green"
          icon="heart"
          onPress={() => router.push({ pathname: "/onboarding/causes" } as any)}
        />
      </View>

      <TimingSelector
        options={mode === "crew" ? timingOptions.crew : timingOptions.solo}
        selected={timing}
        onSelect={setTiming}
        title={mode === "crew" ? "When should we look for matches?" : "When do you want to help?"}
      />

      <View style={styles.footerBand}>
        <PrimaryButton onPress={showMatches}>
          {mode === "crew" && !activeCrew ? "Create or join a crew" : "Show matches"}
        </PrimaryButton>
        <View style={styles.privacyRow}><Icon name="lock" size={12} color={colors.white} /><Text style={styles.privacy}>Your info is private and secure.</Text><Icon name="heart" size={11} color={colors.sun} /></View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  topBar: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  profileButton: {
    position: "absolute",
    right: 0,
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.action,
    borderWidth: 1.5,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  hero: {
    minHeight: 126,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    overflow: "hidden",
    position: "relative",
  },
  heroCopy: {
    flex: 1,
    gap: spacing.xs,
    zIndex: 1,
  },
  title: {
    ...typography.title,
    fontSize: 36,
    lineHeight: 38,
  },
  subtitle: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 250,
  },
  mascotWrap: {
    width: 128,
    alignItems: "center",
    justifyContent: "flex-end",
    marginRight: -22,
    marginBottom: -24,
    position: "relative",
  },
  burst: { position: "absolute", left: -2, top: -1 },
  timeCard: {
    backgroundColor: colors.sun,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.ink,
    padding: spacing.md,
  },
  preferencesRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  footerBand: { backgroundColor: colors.deep, marginHorizontal: -16, marginBottom: -24, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10, gap: 9 },
  privacyRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 },
  privacy: {
    color: colors.white,
    fontSize: 10,
    textAlign: "center",
    fontWeight: "700",
  },
});
