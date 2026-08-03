import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { Icon } from "@/components/Icon";
import { TextButton } from "@/components/TextButton";
import { colors, fonts, spacing, typography } from "@/theme/tokens";

export default function WelcomeScreen() {
  const router = useRouter();
  const { height, width } = useWindowDimensions();
  const { replay } = useLocalSearchParams<{ replay?: string }>();
  const replaying = replay === "1";
  const compact = height < 900 || width < 375;
  const narrow = width < 360;

  return (
    <AppScreen scroll={false} contentStyle={styles.screen} backgroundColor={colors.canvas} bottomSafeAreaColor={colors.deep}>
      <Wordmark size="large" centered />
      <View style={styles.heroCopy}>
        <Text accessibilityRole="header" style={[styles.heroTitle, compact && styles.heroTitleCompact]}>
          Do good{"\n"}in the <Text style={styles.highlight}>time</Text>{"\n"}you have.
        </Text>
        <Text style={styles.subtitle}>Find simple ways to help - solo or with your crew.</Text>
      </View>

      <View style={[styles.mascotStage, compact && styles.mascotStageCompact]}>
        <View style={styles.flag}><Icon name="flag" size={compact ? 102 : 118} strokeWidth={1.6} /></View>
        <View style={styles.burst}><Icon name="burst" size={compact ? 39 : 46} color={colors.action} strokeWidth={2.7} /></View>
        <View style={styles.flower}><Icon name="flower" size={compact ? 52 : 60} /></View>
        <View style={styles.dooey}><Mascot pose="dooey-sticker" size={compact ? 214 : 245} /></View>
        <View style={styles.belle}><Mascot pose="belle-sign" size={compact ? 145 : 164} /></View>
      </View>

      <View style={[styles.actions, { marginHorizontal: narrow ? -spacing.md : -20, paddingHorizontal: narrow ? spacing.md : 20 }]}>
        <PrimaryButton onPress={() => router.push({ pathname: "/intro", params: replaying ? { replay: "1" } : undefined } as never)}>
          Get started
        </PrimaryButton>
        <TextButton tone="inverse" onPress={() => router.push({ pathname: replaying ? "/home" : "/signup" } as never)}>{replaying ? "Back to home" : "I already have an account"}</TextButton>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { justifyContent: "space-between", paddingTop: spacing.md, paddingBottom: 0 },
  heroCopy: { gap: spacing.sm },
  heroTitle: { ...typography.hero, fontSize: 51, lineHeight: 47 },
  heroTitleCompact: { fontSize: 46, lineHeight: 43 },
  highlight: { backgroundColor: colors.action },
  subtitle: { ...typography.body, fontFamily: fonts.bold, color: colors.ink, maxWidth: 290 },
  mascotStage: { minHeight: 292, position: "relative" },
  mascotStageCompact: { minHeight: 252 },
  dooey: { position: "absolute", right: 0, bottom: 0 },
  belle: { position: "absolute", left: spacing.xs, bottom: spacing.xs, zIndex: 2 },
  flag: { position: "absolute", right: spacing.xxs, top: 0, zIndex: 3 },
  burst: { position: "absolute", left: 15, top: 24, zIndex: 3 },
  flower: { position: "absolute", right: 5, bottom: 3, zIndex: 4 },
  actions: { gap: spacing.xs, backgroundColor: colors.deep, paddingTop: spacing.lg, paddingBottom: spacing.lg },
});
