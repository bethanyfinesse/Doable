import { useRouter } from "expo-router";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Mascot } from "@/components/Mascot";
import { AppScreen } from "@/components/AppScreen";
import { Wordmark } from "@/components/Wordmark";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, fonts } from "@/theme/tokens";

export default function SignupScreen() {
  const router = useRouter();
  const { name, contact, setName, setContact } = useAppContext();
  return (
    <AppScreen>
      <View style={styles.hero}>
        <Wordmark />
        <Text style={styles.subtitle}>DO GOOD IN THE TIME YOU HAVE.</Text>
        <Text style={styles.body}>
          Find simple ways to help — solo or with your crew.
        </Text>
        <View style={styles.art}><Mascot pose="together-flag" size={180} /></View>
      </View>
      <View style={styles.form}>
        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
        />
        <Text style={styles.label}>Email or phone</Text>
        <TextInput
          style={styles.input}
          value={contact}
          onChangeText={setContact}
          placeholder="you@example.com"
        />
      </View>
      <PrimaryButton
        onPress={() => {
          router.push({ pathname: "/onboarding/skills" } as any);
        }}
      >
        Continue
      </PrimaryButton>
      <OutlineButton onPress={() => router.push({ pathname: "/home" } as any)}>
        Continue with Google
      </OutlineButton>
      <OutlineButton onPress={() => router.push({ pathname: "/home" } as any)}>
        Continue with Apple
      </OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
  },
  subtitle: {
    fontSize: 38,
    lineHeight: 40,
    fontFamily: fonts.display,
    color: colors.ink,
  },
  art: { backgroundColor: colors.lavender, borderRadius: radius.md, alignItems: "center" },
  body: {
    fontFamily: fonts.body,
    color: colors.ink,
    fontSize: 16,
    lineHeight: 24,
  },
  form: {
    gap: spacing.sm,
  },
  label: {
    color: colors.ink,
    fontWeight: "700",
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.md,
    padding: spacing.md,
  },
});
