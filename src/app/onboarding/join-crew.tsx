import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

export default function JoinCrewScreen() {
  const router = useRouter();
  const { joinCrew } = useAppContext();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  return (
    <AppScreen>
      <Text style={styles.title}>Join a crew</Text>
      <Text style={styles.subtitle}>
        Enter the invite code or link from your crew leader.
      </Text>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={setCode}
        placeholder="DOABLE26"
        autoCapitalize="characters"
      />
      <PrimaryButton
        onPress={() => {
          if (!joinCrew(code)) {
            setError("Invalid code. Try DOABLE26.");
            return;
          }
          router.push({ pathname: "/onboarding/calendar" } as any);
        }}
      >
        Join Crew
      </PrimaryButton>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  error: {
    color: "#B00020",
    fontWeight: "700",
  },
});
