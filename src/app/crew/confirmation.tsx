import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing } from "@/theme/tokens";

export default function CrewConfirmationScreen() {
  const router = useRouter();
  const { selectedOpportunity, activeCrew, confirmCrewBooking } =
    useAppContext();

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <Text style={styles.title}>No crew selection found</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <Text style={styles.title}>Added to everyone’s calendar</Text>
      <Text style={styles.subtitle}>{selectedOpportunity.title}</Text>
      <Text style={styles.body}>Date: This week</Text>
      <Text style={styles.body}>Location: {selectedOpportunity.location}</Text>
      <Text style={styles.body}>
        Crew size: {activeCrew?.members.length ?? 1} people
      </Text>
      <PrimaryButton
        onPress={() => {
          confirmCrewBooking();
          router.push({ pathname: "/home" } as any);
        }}
      >
        Back home
      </PrimaryButton>
      <OutlineButton
        onPress={() => router.push({ pathname: "/profile" } as any)}
      >
        View impact
      </OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.ink,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.belle,
    marginBottom: spacing.sm,
  },
  body: {
    color: colors.gray,
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
});
