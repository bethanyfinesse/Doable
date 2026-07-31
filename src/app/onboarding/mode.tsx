import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, shadow, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

const options = [
  {
    label: "Just me",
    icon: "user" as IconName,
    description: "Find a quick match and book it instantly.",
    tone: colors.pink,
    action: "solo" as const,
  },
  {
    label: "Start a crew",
    icon: "group" as IconName,
    description: "Invite friends, vote, and help together.",
    tone: colors.lavenderSoft,
    action: "create" as const,
  },
  {
    label: "Join a crew",
    icon: "plus" as IconName,
    description: "Use an invite link or crew code.",
    tone: colors.deepSoft,
    action: "join" as const,
  },
];

export default function ModeScreen() {
  const router = useRouter();
  const { setMode } = useAppContext();

  const select = (action: (typeof options)[number]["action"]) => {
    if (action === "solo") {
      setMode("solo");
      router.push({ pathname: "/onboarding/calendar" } as any);
      return;
    }
    setMode("crew");
    router.push({ pathname: action === "create" ? "/onboarding/create-crew" : "/onboarding/join-crew" } as any);
  };

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={3} total={8} label="Personalize Doable" />
      <View style={styles.hero}>
        <SectionTitle title="Solo or crew?" subtitle="Help your way today. You can switch modes from Home anytime." />
        <Mascot pose="together-wave" size={105} />
      </View>
      <View style={styles.options}>
        {options.map((option) => (
          <Pressable
            key={option.label}
            onPress={() => select(option.action)}
            style={({ pressed }) => [styles.card, { backgroundColor: option.tone }, pressed && styles.pressed]}
          >
            <View style={styles.iconBubble}><Icon name={option.icon} size={24} strokeWidth={2.1} /></View>
            <View style={styles.cardCopy}>
              <Text style={styles.cardTitle}>{option.label}</Text>
              <Text style={styles.cardBody}>{option.description}</Text>
            </View>
            <View style={styles.arrow}><Icon name="arrow-right" size={19} color={colors.white} strokeWidth={2.2} /></View>
          </Pressable>
        ))}
      </View>
      <Text style={styles.note}>Crew members can vote from a notification. No group chat scheduling required.</Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: {
    minHeight: 140,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.xs,
  },
  options: { gap: spacing.sm },
  card: {
    minHeight: 112,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    ...shadow.card,
  },
  pressed: { opacity: 0.76, transform: [{ scale: 0.99 }] },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  cardCopy: { flex: 1, gap: 4 },
  cardTitle: { color: colors.ink, fontSize: 18, fontWeight: "900" },
  cardBody: { color: colors.inkSoft, fontSize: 13, lineHeight: 18, fontWeight: "600" },
  arrow: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  note: {
    color: colors.inkSoft,
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
    fontWeight: "700",
    paddingHorizontal: spacing.lg,
  },
});
