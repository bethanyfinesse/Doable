import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { colors, fonts, spacing, typography } from "@/theme/tokens";

export default function WelcomeScreen() {
  const router = useRouter();
  const { replay } = useLocalSearchParams<{ replay?: string }>();
  const replaying = replay === "1";

  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <Wordmark size="medium" centered />
      <View style={styles.heroCopy}>
        <Text accessibilityRole="header" style={styles.heroTitle}>
          Do good{"\n"}in the <Text style={styles.highlight}>time</Text>{"\n"}you have.
        </Text>
        <Text style={styles.subtitle}>Find simple ways to help - solo or with your crew.</Text>
      </View>

      <View style={styles.mascotStage}>
        <Mascot pose="together-flag" size={248} />
      </View>

      <View style={styles.actions}>
        <PrimaryButton onPress={() => router.push({ pathname: "/intro", params: replaying ? { replay: "1" } : undefined } as never)}>
          Get started
        </PrimaryButton>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: replaying ? "/home" : "/signup" } as never)}
          style={styles.loginButton}
        >
          <Text style={styles.loginText}>{replaying ? "Back to home" : "I already have an account"}</Text>
        </Pressable>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { justifyContent: "space-between", paddingTop: spacing.lg, paddingBottom: spacing.lg },
  heroCopy: { gap: spacing.sm },
  heroTitle: { ...typography.hero, fontSize: 48, lineHeight: 47 },
  highlight: { backgroundColor: colors.action },
  subtitle: { ...typography.body, fontFamily: fonts.bold, color: colors.ink, maxWidth: 290 },
  mascotStage: { minHeight: 280, alignItems: "center", justifyContent: "center" },
  actions: { gap: spacing.sm },
  loginButton: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  loginText: { color: colors.ink, fontFamily: fonts.bold, fontSize: 13, textDecorationLine: "underline" },
});
