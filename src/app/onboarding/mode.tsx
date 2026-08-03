import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { border, colors, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Mode } from "@/types";

const options = [
  {
    label: "Just me",
    icon: "user" as IconName,
    description: "Find a quick match and book it instantly.",
    action: "solo" as Mode,
  },
  {
    label: "My crew",
    icon: "group" as IconName,
    description: "Create or join a crew, then vote together.",
    action: "crew" as Mode,
  },
];

export default function ModeScreen() {
  const router = useRouter();
  const { setMode } = useAppContext();
  const [selected, setSelected] = useState<Mode>("solo");

  const next = () => {
    setMode(selected);
    router.push({ pathname: selected === "solo" ? "/onboarding/calendar" : "/onboarding/create-crew" } as any);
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
            accessibilityRole="radio"
            accessibilityState={{ selected: selected === option.action }}
            onPress={() => setSelected(option.action)}
            style={({ pressed }) => [styles.card, selected === option.action && styles.selected, pressed && styles.pressed]}
          >
            <View style={styles.iconBubble}><Icon name={option.icon} size={24} strokeWidth={2.1} /></View>
            <View style={styles.cardCopy}>
              <Text style={styles.cardTitle}>{option.label}</Text>
              <Text style={styles.cardBody}>{option.description}</Text>
            </View>
            <Icon name={selected === option.action ? "radio-selected" : "radio"} size={25} color={colors.ink} />
          </Pressable>
        ))}
      </View>
      <Text style={styles.note}>Crew members can vote from a notification. No group chat scheduling required.</Text>
      <View style={styles.action}><PrimaryButton onPress={next}>Continue</PrimaryButton></View>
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
    borderWidth: border.default,
    borderColor: colors.ink,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.white,
  },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  selected: { borderWidth: border.selected, backgroundColor: colors.action },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: border.hairline,
    borderColor: colors.grayLight,
  },
  cardCopy: { flex: 1, gap: 4 },
  cardTitle: { color: colors.ink, fontSize: 18, fontWeight: "900" },
  cardBody: { color: colors.inkSoft, fontSize: 13, lineHeight: 18, fontWeight: "600" },
  note: {
    color: colors.inkSoft,
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
    fontWeight: "700",
    paddingHorizontal: spacing.lg,
  },
  action: { marginTop: "auto" },
});
