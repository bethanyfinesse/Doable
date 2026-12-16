import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

export default function CreateCrewScreen() {
  const router = useRouter();
  const { createCrew } = useAppContext();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <AppScreen>
      <Text style={styles.title}>Start your crew</Text>
      <Text style={styles.subtitle}>
        Give your crew a name and get a join code.
      </Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Team name"
      />
      <PrimaryButton
        onPress={() => {
          if (!name.trim()) {
            setMessage("Please enter a crew name.");
            return;
          }
          createCrew(name.trim());
          router.push({ pathname: "/onboarding/calendar" } as any);
        }}
      >
        Continue
      </PrimaryButton>
      <OutlineButton onPress={() => setMessage("Invite link copied!")}>
        Invite from contacts
      </OutlineButton>
      <OutlineButton onPress={() => setMessage("Link ready to share in-app.")}>
        Share invite link
      </OutlineButton>
      {message ? <Text style={styles.message}>{message}</Text> : null}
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
  message: {
    color: colors.ink,
    marginTop: spacing.sm,
    fontWeight: "700",
  },
});
