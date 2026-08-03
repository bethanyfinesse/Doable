import { useEffect, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { Wordmark } from "@/components/Wordmark";
import { useAppContext } from "@/context/AppContext";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { colors, motion, spacing, typography } from "@/theme/tokens";

export default function SplashScreen() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { hydrated, firstLaunchComplete, onboardingComplete, name } = useAppContext();
  const [opacity] = useState(() => new Animated.Value(reducedMotion ? 1 : 0));
  const [scale] = useState(() => new Animated.Value(reducedMotion ? 1 : 0.94));

  useEffect(() => {
    if (!hydrated) return;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: reducedMotion ? 0 : motion.standard,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        damping: 14,
        stiffness: 120,
        useNativeDriver: true,
      }),
    ]).start();

    const destination = onboardingComplete || name
      ? "/home"
      : firstLaunchComplete
        ? "/signup"
        : "/welcome";
    const timeout = setTimeout(
      () => router.replace({ pathname: destination } as never),
      reducedMotion ? 350 : motion.splash,
    );
    return () => clearTimeout(timeout);
  }, [firstLaunchComplete, hydrated, name, onboardingComplete, opacity, reducedMotion, router, scale]);

  return (
    <AppScreen scroll={false} contentStyle={styles.screen}>
      <Animated.View style={[styles.brand, { opacity, transform: [{ scale }] }]}>
        <Wordmark size="large" centered />
        <Mascot pose="together-flag" size={210} />
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={styles.line}>Small time. Big impact.</Text>
          <Text style={styles.subline}>Helping should always feel doable.</Text>
        </View>
      </Animated.View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: "center", justifyContent: "center", paddingBottom: spacing.xxl },
  brand: { alignItems: "center", gap: spacing.lg },
  copy: { alignItems: "center", gap: spacing.xs },
  line: { ...typography.heading, textAlign: "center" },
  subline: { ...typography.caption, color: colors.inkSoft, textAlign: "center" },
});
