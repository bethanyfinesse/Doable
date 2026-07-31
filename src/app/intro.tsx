import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Mascot, MascotPose } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts, radius, spacing, typography } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

const slides = [
  {
    key: "time",
    eyebrow: "Built around your schedule",
    title: "Every minute can matter.",
    body: "Choose how much time you have, and Doable will find opportunities that fit.",
    pose: "dooey-stopwatch" as MascotPose,
  },
  {
    key: "matches",
    eyebrow: "No endless searching",
    title: "Matches made for you.",
    body: "We use your skills, causes, location, and availability to recommend meaningful ways to help.",
    pose: "belle-heart" as MascotPose,
  },
  {
    key: "mode",
    eyebrow: "Flexible by design",
    title: "Help your way.",
    body: "Book something for yourself or invite your crew and vote together - without a long group chat.",
    pose: "together-flag" as MascotPose,
  },
  {
    key: "impact",
    eyebrow: "Encouragement, not pressure",
    title: "See the difference your time makes.",
    body: "Track your hours, completed tasks, and the impact you create together.",
    pose: "belle-community" as MascotPose,
  },
  {
    key: "ready",
    eyebrow: "You set the pace",
    title: "Ready to make some time count?",
    body: "Tell us what you care about and we’ll make your first match feel simple.",
    pose: "dooey-big-wave" as MascotPose,
  },
] as const;

export default function IntroScreen() {
  const router = useRouter();
  const { replay } = useLocalSearchParams<{ replay?: string }>();
  const { width } = useWindowDimensions();
  const { completeFirstLaunch, name } = useAppContext();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const pageWidth = Math.min(width, 520);
  const replaying = replay === "1";

  const finish = () => {
    completeFirstLaunch();
    router.replace({ pathname: replaying && name ? "/home" : "/signup" } as never);
  };

  const goTo = (next: number) => {
    const index = Math.max(0, Math.min(slides.length - 1, next));
    scrollRef.current?.scrollTo({ x: index * pageWidth, animated: true });
    setActiveIndex(index);
  };

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / pageWidth));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.shell, { width: pageWidth }]}> 
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={activeIndex === 0 ? "Back to welcome" : "Previous introduction page"}
            onPress={() => activeIndex === 0 ? router.back() : goTo(activeIndex - 1)}
            style={styles.headerAction}
          >
            <View style={styles.backRow}><Icon name="arrow-left" size={17} /><Text style={styles.headerActionText}>Back</Text></View>
          </Pressable>
          <Wordmark size="small" centered />
          <Pressable accessibilityRole="button" onPress={finish} style={styles.headerAction}>
            <Text style={[styles.headerActionText, styles.skipText]}>Skip</Text>
          </Pressable>
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
          accessibilityLabel="Doable introduction"
        >
          {slides.map((slide) => (
            <View key={slide.key} style={[styles.slide, { width: pageWidth }]}> 
              <View style={styles.copy}>
                <Text style={styles.eyebrow}>{slide.eyebrow}</Text>
                <Text accessibilityRole="header" style={styles.title}>{slide.title}</Text>
                <Text style={styles.body}>{slide.body}</Text>
              </View>
              <SlideVisual slideKey={slide.key} pose={slide.pose} />
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View accessibilityRole="tablist" style={styles.dots}>
            {slides.map((slide, index) => (
              <Pressable
                key={slide.key}
                accessibilityRole="tab"
                accessibilityLabel={`Introduction page ${index + 1} of ${slides.length}`}
                accessibilityState={{ selected: index === activeIndex }}
                onPress={() => goTo(index)}
                style={styles.dotTarget}
              >
                <View style={[styles.dot, index === activeIndex && styles.activeDot]} />
              </Pressable>
            ))}
          </View>
          <PrimaryButton onPress={() => activeIndex === slides.length - 1 ? finish() : goTo(activeIndex + 1)}>
            {activeIndex === slides.length - 1 ? (replaying ? "Back to Doable" : "Create my account") : "Continue"}
          </PrimaryButton>
          {activeIndex === slides.length - 1 && !replaying ? (
            <Pressable accessibilityRole="button" onPress={finish} style={styles.loginAction}>
              <Text style={styles.loginText}>Log in instead</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

function SlideVisual({ slideKey, pose }: { slideKey: string; pose: MascotPose }) {
  return (
    <View style={styles.visual}>
      {slideKey === "time" ? (
        <View style={styles.timePills}>{["15 min", "30 min", "1 hour", "Half day"].map((label, index) => <View key={label} style={[styles.timePill, index === 1 && styles.timePillActive]}><Text style={styles.timePillText}>{label}</Text></View>)}</View>
      ) : null}
      {slideKey === "matches" ? (
        <View style={styles.matchStack}>
          <MiniMatch tone={colors.pink} title="Pack food bags" meta="30 min · Anyone can · In person" />
          <MiniMatch tone={colors.lavenderSoft} title="Tutor a student" meta="1 hour · Tutoring · Education" />
          <MiniMatch tone={colors.deepSoft} title="Sort donations" meta="45 min · Organizing · Community" />
        </View>
      ) : null}
      {slideKey === "mode" ? (
        <View style={styles.modeRow}><ModeCard title="Just Me" body="Choose and book" active /><ModeCard title="My Crew" body="Invite and vote" /></View>
      ) : null}
      {slideKey === "impact" ? (
        <View style={styles.impactCard}><Text style={styles.impactLabel}>YOUR IMPACT</Text><View style={styles.impactStats}><ImpactStat value="24.5" label="hours given" /><ImpactStat value="18" label="tasks complete" /><ImpactStat value="5" label="crew moments" /></View></View>
      ) : null}
      <View style={styles.mascot}><Mascot pose={pose} size={slideKey === "ready" ? 170 : 130} /></View>
    </View>
  );
}

function MiniMatch({ tone, title, meta }: { tone: string; title: string; meta: string }) {
  return <View style={[styles.miniMatch, { backgroundColor: tone }]}><View style={styles.miniIcon}><Icon name="heart" size={18} color={colors.action} /></View><View style={styles.miniCopy}><Text style={styles.miniTitle}>{title}</Text><Text style={styles.miniMeta}>{meta}</Text></View></View>;
}

function ModeCard({ title, body, active = false }: { title: string; body: string; active?: boolean }) {
  return <View style={[styles.modeCard, active && styles.modeCardActive]}><Text style={styles.modeTitle}>{title}</Text><Text style={styles.modeBody}>{body}</Text><Icon name={active ? "radio-selected" : "radio"} size={20} /></View>;
}

function ImpactStat({ value, label }: { value: string; label: string }) {
  return <View style={styles.impactStat}><Text style={styles.impactValue}>{value}</Text><Text style={styles.impactStatLabel}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.canvas, alignItems: "center" },
  shell: { flex: 1 },
  header: { minHeight: 58, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerAction: { width: 88, minHeight: 44, justifyContent: "center" },
  headerActionText: { color: colors.ink, fontFamily: fonts.bold, fontSize: 13 },
  backRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  skipText: { textAlign: "right", textDecorationLine: "underline" },
  slide: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  copy: { gap: spacing.sm },
  eyebrow: { ...typography.caption, color: colors.deep, textTransform: "uppercase", letterSpacing: 0.8 },
  title: { ...typography.title, fontSize: 35, lineHeight: 38 },
  body: { ...typography.body, fontSize: 15, lineHeight: 21 },
  visual: { flex: 1, minHeight: 330, alignItems: "center", justifyContent: "center", gap: spacing.md, position: "relative" },
  mascot: { alignItems: "center", justifyContent: "center" },
  footer: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.xs },
  dots: { flexDirection: "row", justifyContent: "center" },
  dotTarget: { width: 32, height: 36, alignItems: "center", justifyContent: "center" },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.grayLight },
  activeDot: { width: 22, backgroundColor: colors.ink },
  loginAction: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  loginText: { color: colors.ink, fontFamily: fonts.bold, textDecorationLine: "underline", fontSize: 13 },
  timePills: { flexDirection: "row", gap: 6, flexWrap: "wrap", justifyContent: "center" },
  timePill: { backgroundColor: colors.white, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.ink, paddingHorizontal: 13, paddingVertical: 9 },
  timePillActive: { backgroundColor: colors.action },
  timePillText: { color: colors.ink, fontFamily: fonts.strong, fontSize: 11 },
  matchStack: { width: "100%", gap: spacing.xs },
  miniMatch: { minHeight: 64, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.sm, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  miniIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  miniCopy: { flex: 1 },
  miniTitle: { color: colors.ink, fontFamily: fonts.strong, fontSize: 13 },
  miniMeta: { color: colors.inkSoft, fontFamily: fonts.bold, fontSize: 9, marginTop: 3 },
  modeRow: { flexDirection: "row", gap: spacing.sm, width: "100%" },
  modeCard: { flex: 1, minHeight: 120, borderRadius: radius.lg, backgroundColor: colors.lavenderSoft, borderWidth: 1.5, borderColor: colors.ink, padding: spacing.md, gap: 4 },
  modeCardActive: { backgroundColor: colors.pink },
  modeTitle: { color: colors.ink, fontFamily: fonts.strong, fontSize: 16 },
  modeBody: { color: colors.inkSoft, fontSize: 11 },
  modeCheck: { color: colors.deep, fontFamily: fonts.strong, fontSize: 20, marginTop: "auto" },
  impactCard: { width: "100%", backgroundColor: colors.deep, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  impactLabel: { color: colors.grow, fontFamily: fonts.strong, fontSize: 10, letterSpacing: 1 },
  impactStats: { flexDirection: "row", gap: spacing.xs },
  impactStat: { flex: 1, backgroundColor: colors.white, borderRadius: radius.md, padding: spacing.sm },
  impactValue: { color: colors.ink, fontFamily: fonts.display, fontSize: 20 },
  impactStatLabel: { color: colors.gray, fontFamily: fonts.bold, fontSize: 8, marginTop: 3 },
});
