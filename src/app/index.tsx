import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts, radius, spacing, typography } from "@/theme/tokens";

export default function Index() {
  const router = useRouter();
  const { name } = useAppContext();

  useEffect(() => {
    if (name) {
      router.replace({ pathname: "/home" } as any);
    }
  }, [name, router]);

  if (name) return null;

  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <View style={styles.topBar}>
        <Wordmark size="medium" centered />
      </View>

      <View style={styles.heroCopy}>
        <Text style={styles.heroTitle}>
          Do good{"\n"}in the <Text style={styles.highlight}>time</Text>{"\n"}you have.
        </Text>
        <Text style={styles.subtitle}>Find simple ways to help - solo or with your crew.</Text>
      </View>

      <View style={styles.mascotStage}>
        <View style={styles.sunShape} />
        <View style={styles.purpleShape} />
        <Mascot pose="together-flag" size={205} />
        <View style={styles.noteLeft}><Text style={styles.noteText}>Everyone{"\n"}can help</Text></View>
        <View style={styles.noteRight}><Text style={styles.noteText}>You’ve got{"\n"}time</Text></View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton onPress={() => router.push({ pathname: "/signup" } as any)}>Get started</PrimaryButton>
        <Pressable onPress={() => router.push({ pathname: "/signup" } as any)} style={styles.loginButton}>
          <Text style={styles.loginText}>Already have an account? <Text style={styles.loginLink}>Log in</Text></Text>
        </Pressable>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: "space-between",
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  topBar: {
    alignItems: "center",
    justifyContent: "center",
  },
  heroCopy: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  heroTitle: {
    ...typography.hero,
    fontSize: 48,
    lineHeight: 47,
  },
  highlight: {
    backgroundColor: colors.action,
  },
  subtitle: {
    ...typography.body,
    maxWidth: 280,
    fontFamily: fonts.bold,
    color: colors.ink,
  },
  mascotStage: {
    minHeight: 250,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginVertical: spacing.sm,
  },
  sunShape: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.dooeySoft,
    right: -30,
    top: 12,
  },
  purpleShape: {
    position: "absolute",
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: colors.lavender,
    left: -28,
    bottom: 5,
  },
  noteLeft: {
    position: "absolute",
    left: 2,
    bottom: 12,
    backgroundColor: colors.deep,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    transform: [{ rotate: "-5deg" }],
  },
  noteRight: {
    position: "absolute",
    right: 2,
    top: 34,
    backgroundColor: colors.sun,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    transform: [{ rotate: "5deg" }],
  },
  noteText: {
    fontFamily: fonts.playful,
    color: colors.white,
    fontSize: 10,
    lineHeight: 12,
    fontWeight: "900",
    textAlign: "center",
  },
  actions: {
    gap: spacing.sm,
  },
  loginButton: {
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  loginText: {
    color: colors.inkSoft,
    fontSize: 12,
    fontWeight: "700",
  },
  loginLink: {
    color: colors.ink,
    textDecorationLine: "underline",
    fontWeight: "900",
  },
});
