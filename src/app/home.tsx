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
        <Wordmark size="small" />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => router.push({ pathname: "/profile" } as any)}
          style={({ pressed }) => [styles.profileButton, pressed && styles.pressed]}
        >
          <Text style={styles.profileIcon}>○</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.title}>Ready to help?</Text>
          <Text style={styles.subtitle}>
            You’ve got time. We’ll find the right way to put it to good use.
          </Text>
        </View>
        <View style={styles.mascotWrap}>
          <View style={styles.mascotGlow} />
          <Mascot pose={mode === "solo" ? "dooey-wave" : "together-wave"} size={mode === "solo" ? 118 : 104} />
        </View>
      </View>

      <SegmentedToggle
        options={[
          { label: "Just Me", value: "solo", icon: "●" },
          { label: activeCrew ? activeCrew.name : "My Crew", value: "crew", icon: "●●" },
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
          icon="✦"
          onPress={() => router.push({ pathname: "/onboarding/skills" } as any)}
        />
        <PreferenceCard
          title="Cares about"
          items={causes}
          tone="green"
          icon="♥"
          onPress={() => router.push({ pathname: "/onboarding/causes" } as any)}
        />
      </View>

      <TimingSelector
        options={mode === "crew" ? timingOptions.crew : timingOptions.solo}
        selected={timing}
        onSelect={setTiming}
        title={mode === "crew" ? "When should we look for matches?" : "When do you want to help?"}
      />

      <PrimaryButton onPress={showMatches}>
        {mode === "crew" && !activeCrew ? "Create or join a crew" : "Show matches"}
      </PrimaryButton>
      <Text style={styles.privacy}>🔒 Your info is private and secure.</Text>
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
    justifyContent: "space-between",
  },
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.action,
    borderWidth: 1.5,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  profileIcon: {
    color: colors.ink,
    fontSize: 23,
    lineHeight: 24,
    fontWeight: "900",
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
  },
  heroCopy: {
    flex: 1,
    gap: spacing.xs,
    zIndex: 1,
  },
  title: {
    ...typography.title,
    fontSize: 34,
    lineHeight: 36,
  },
  subtitle: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 250,
  },
  mascotWrap: {
    width: 115,
    alignItems: "center",
    justifyContent: "flex-end",
    marginRight: -10,
    marginBottom: -12,
    position: "relative",
  },
  mascotGlow: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.dooeySoft,
    top: -18,
  },
  timeCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.grayLight,
    padding: spacing.md,
  },
  preferencesRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  privacy: {
    color: colors.gray,
    fontSize: 10,
    textAlign: "center",
    fontWeight: "700",
  },
});
