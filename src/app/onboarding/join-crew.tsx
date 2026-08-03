import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { FormField } from "@/components/FormField";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";
import { Icon } from "@/components/Icon";

export default function JoinCrewScreen() {
  const router = useRouter();
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const { joinCrew } = useAppContext();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!joinCrew(code)) {
      setError("That code didn’t work. Try DOABLE26.");
      return;
    }
    router.push((returnTo || "/onboarding/calendar") as never);
  };

  return (
    <AppScreen keyboardAvoiding contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={4} total={8} label="Join your people" />
      <View style={styles.hero}>
        <View style={styles.copy}><SectionTitle title="Join a crew" subtitle="Paste an invite link or enter the six-to-eight character code." /></View>
        <Mascot pose="belle-community" size={98} />
      </View>
      <View style={styles.card}>
        <View style={styles.codeIcon}><Icon name="code" size={34} color={colors.belleDeep} strokeWidth={2} /></View>
        <FormField
          label="Invite code or link"
          value={code}
          onChangeText={(value) => { setCode(value); setError(""); }}
          placeholder="DOABLE26"
          autoCapitalize="characters"
          autoCorrect={false}
        />
        {error ? <Text style={styles.error}>{error}</Text> : <Text style={styles.helper}>Demo code: DOABLE26</Text>}
      </View>
      <PrimaryButton onPress={submit}>Join crew</PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 135, flexDirection: "row", alignItems: "flex-end" },
  copy: { flex: 1 },
  card: {
    backgroundColor: colors.lavenderSoft,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.lg,
    gap: spacing.md,
  },
  codeIcon: {
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.lavenderSoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: colors.ink,
  },
  codeIconText: { color: colors.belleDeep, fontSize: 34, fontWeight: "900" },
  error: { color: colors.red, fontWeight: "800", fontSize: 12 },
  helper: { color: colors.gray, fontWeight: "700", fontSize: 11 },
});
