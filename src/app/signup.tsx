import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { FormField } from "@/components/FormField";
import { InlineAlert } from "@/components/InlineAlert";
import { Mascot } from "@/components/Mascot";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export default function SignupScreen() {
  const router = useRouter();
  const { name, contact, setName, setContact } = useAppContext();
  const [error, setError] = useState<string | null>(null);
  const nameValid = name.trim().length >= 2;
  const contactValid = contact.includes("@") || contact.replace(/\D/g, "").length >= 10;

  const continueWithDetails = () => {
    if (!nameValid) {
      setError("Add your name so we know what to call you.");
      return;
    }
    if (!contactValid) {
      setError("Enter a valid email address or phone number.");
      return;
    }
    setError(null);
    router.push({ pathname: "/onboarding/skills" } as never);
  };

  const socialContinue = (provider: "Google" | "Apple") => {
    if (!name.trim()) setName("Jordan Lee");
    if (!contact.trim()) setContact(`jordan@${provider.toLowerCase()}.com`);
    router.push({ pathname: "/onboarding/skills" } as any);
  };

  return (
    <AppScreen keyboardAvoiding contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.eyebrow}>Let’s make helping feel doable</Text>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.body}>We’ll use your preferences to find meaningful ways to help without overwhelming your schedule.</Text>
        </View>
        <View style={styles.mascotWrap}><Mascot pose="dooey-wave" size={108} /></View>
      </View>

      <View style={styles.formCard}>
        <FormField
          label="Full name"
          icon="user"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          textContentType="name"
          autoComplete="name"
        />
        <FormField
          label="Email or phone"
          icon="mail"
          value={contact}
          onChangeText={setContact}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        {error ? <InlineAlert title="Check your details" tone="error">{error}</InlineAlert> : null}
        <PrimaryButton disabled={!name.trim() || !contact.trim()} onPress={continueWithDetails}>Continue</PrimaryButton>
      </View>

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>or continue with</Text>
        <View style={styles.divider} />
      </View>

      <View style={styles.socialButtons}>
        <OutlineButton icon="google" onPress={() => socialContinue("Google")}>Google</OutlineButton>
        <OutlineButton icon="apple" onPress={() => socialContinue("Apple")}>Apple</OutlineButton>
      </View>

      <Pressable style={styles.login} onPress={() => socialContinue("Google")}>
        <Text style={styles.loginText}>Already have an account? <Text style={styles.loginLink}>Log in</Text></Text>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    gap: spacing.lg,
  },
  hero: {
    minHeight: 155,
    borderRadius: radius.lg,
    backgroundColor: colors.lavenderSoft,
    padding: spacing.lg,
    overflow: "hidden",
    flexDirection: "row",
  },
  heroCopy: {
    flex: 1,
    gap: spacing.xs,
    zIndex: 1,
  },
  mascotWrap: {
    alignSelf: "flex-end",
    marginRight: -28,
    marginBottom: -22,
  },
  eyebrow: {
    ...typography.caption,
    color: colors.belleDeep,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  title: {
    ...typography.title,
  },
  body: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
  },
  formCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.lavenderSoft,
    borderWidth: 1.5,
    borderColor: colors.ink,
    padding: spacing.lg,
    gap: spacing.md,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.grayLight,
  },
  dividerText: {
    color: colors.gray,
    fontSize: 11,
    fontWeight: "700",
  },
  socialButtons: {
    gap: spacing.sm,
  },
  login: {
    minHeight: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    color: colors.inkSoft,
    fontSize: 12,
    fontWeight: "700",
  },
  loginLink: {
    color: colors.ink,
    fontWeight: "900",
    textDecorationLine: "underline",
  },
});
