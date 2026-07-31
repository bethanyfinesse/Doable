import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

const options = [
  {
    label: "Just Me",
    value: "solo" as const,
    description: "Pick a quick volunteer match for yourself.",
  },
  {
    label: "Start a Crew",
    value: "crew" as const,
    description: "Build a group and vote together.",
  },
  {
    label: "Join a Crew",
    value: "crew" as const,
    description: "Join an existing crew with a code.",
  },
];

export default function ModeScreen() {
  const router = useRouter();
  const { setMode } = useAppContext();

  return (
    <AppScreen>
      <Text style={styles.title}>How would you like to help?</Text>
      <View style={styles.cards}>
        <Pressable
          style={styles.card}
          onPress={() => {
            setMode("solo");
            router.push({ pathname: "/onboarding/calendar" } as any);
          }}
        >
          <Text style={styles.cardTitle}>Just Me</Text>
          <Text style={styles.cardBody}>
            Choose a solo opportunity and book it fast.
          </Text>
        </Pressable>
        <Pressable
          style={styles.card}
          onPress={() => {
            setMode("crew");
            router.push({ pathname: "/onboarding/create-crew" } as any);
          }}
        >
          <Text style={styles.cardTitle}>Start a Crew</Text>
          <Text style={styles.cardBody}>
            Invite friends and find a shared match.
          </Text>
        </Pressable>
        <Pressable
          style={styles.card}
          onPress={() => {
            setMode("crew");
            router.push({ pathname: "/onboarding/join-crew" } as any);
          }}
        >
          <Text style={styles.cardTitle}>Join a Crew</Text>
          <Text style={styles.cardBody}>
            Enter a code and connect with a crew.
          </Text>
        </Pressable>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  cards: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.lg,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  cardBody: {
    color: colors.gray,
  },
});
