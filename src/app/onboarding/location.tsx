import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { LocationPreference } from "@/types";
import { border, colors, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

const options: { value: LocationPreference; title: string; body: string; icon: IconName }[] = [
  { value: "either", title: "Show me both", body: "Nearby and remote opportunities", icon: "location" },
  { value: "nearby", title: "Nearby first", body: "Prioritize opportunities in my area", icon: "location" },
  { value: "remote", title: "Remote first", body: "Help from wherever I am", icon: "remote" },
];

export default function LocationScreen() {
  const router = useRouter();
  const { locationPreference, setLocationPreference } = useAppContext();

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={7} total={8} label="Personalize Doable" />
      <View style={styles.hero}>
        <View style={styles.copy}><SectionTitle title="Where do you want to help?" subtitle="Choose a preference, not a restriction. We’ll always show why each match fits." /></View>
        <Mascot pose="belle-heart" size={92} />
      </View>
      <View accessibilityRole="radiogroup" style={styles.options}>
        {options.map((option) => {
          const selected = option.value === locationPreference;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setLocationPreference(option.value)}
              style={({ pressed }) => [styles.option, selected && styles.selected, pressed && styles.pressed]}
            >
              <View style={styles.icon}><Icon name={option.icon} size={22} color={colors.deep} /></View>
              <View style={styles.optionCopy}><Text style={styles.optionTitle}>{option.title}</Text><Text style={styles.optionBody}>{option.body}</Text></View>
              <Icon name={selected ? "radio-selected" : "radio"} size={22} color={colors.deep} />
            </Pressable>
          );
        })}
      </View>
      <View style={styles.action}><PrimaryButton onPress={() => router.push({ pathname: "/onboarding/complete" } as never)}>Continue</PrimaryButton></View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 140, flexDirection: "row", alignItems: "flex-end" },
  copy: { flex: 1 },
  options: { gap: spacing.sm },
  option: { minHeight: 78, borderRadius: radius.lg, borderWidth: border.default, borderColor: colors.ink, backgroundColor: colors.white, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  selected: { borderWidth: border.selected, backgroundColor: colors.action },
  pressed: { opacity: interaction.pressedOpacity, transform: [{ scale: interaction.pressedScale }] },
  icon: { width: 42, height: 42, borderRadius: radius.sm, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  optionCopy: { flex: 1 },
  optionTitle: { color: colors.ink, fontSize: 15, fontWeight: "900" },
  optionBody: { color: colors.inkSoft, fontSize: 11, marginTop: 3, fontWeight: "600" },
  action: { marginTop: "auto" },
});
