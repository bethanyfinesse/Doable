import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { Icon } from "@/components/Icon";
import { colors, fonts, spacing, typography } from "@/theme/tokens";

export default function WelcomeScreen() {
  const router = useRouter();
  const { replay } = useLocalSearchParams<{ replay?: string }>();
  const replaying = replay === "1";

  return (
    <AppScreen scroll={false} contentStyle={styles.screen} backgroundColor={colors.canvas}>
      <Wordmark size="large" centered />
      <View style={styles.heroCopy}>
        <Text accessibilityRole="header" style={styles.heroTitle}>
          Do good{"\n"}in the <Text style={styles.highlight}>time</Text>{"\n"}you have.
        </Text>
        <Text style={styles.subtitle}>Find simple ways to help - solo or with your crew.</Text>
      </View>

      <View style={styles.mascotStage}>
        <View style={styles.flag}><Icon name="flag" size={118} strokeWidth={1.6} /></View>
        <View style={styles.burst}><Icon name="burst" size={46} color={colors.action} strokeWidth={2.7} /></View>
        <View style={styles.flower}><Icon name="flower" size={60} /></View>
        <View style={styles.dooey}><Mascot pose="dooey-sticker" size={245} /></View>
        <View style={styles.belle}><Mascot pose="belle-sign" size={164} /></View>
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
  screen: { justifyContent: "space-between", paddingTop: spacing.md, paddingBottom: 0, overflow: "hidden" },
  heroCopy: { gap: spacing.sm },
  heroTitle: { ...typography.hero, fontSize: 51, lineHeight: 47 },
  highlight: { backgroundColor: colors.action },
  subtitle: { ...typography.body, fontFamily: fonts.bold, color: colors.ink, maxWidth: 290 },
  mascotStage: { minHeight: 292, position: "relative", marginHorizontal: -16 },
  dooey: { position: "absolute", right: -24, bottom: -24 },
  belle: { position: "absolute", left: -4, bottom: 4, zIndex: 2 },
  flag: { position: "absolute", right: -4, top: -17, zIndex: 3 },
  burst: { position: "absolute", left: 15, top: 24, zIndex: 3 },
  flower: { position: "absolute", right: 5, bottom: 3, zIndex: 4 },
  actions: { gap: spacing.xs, backgroundColor: colors.deep, marginHorizontal: -16, paddingHorizontal: 16, paddingTop: 17, paddingBottom: 13, borderTopLeftRadius: 72, borderTopRightRadius: 72 },
  loginButton: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  loginText: { color: colors.white, fontFamily: fonts.bold, fontSize: 12, textDecorationLine: "underline" },
});
