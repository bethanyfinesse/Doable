import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing } from "@/theme/tokens";

export default function SoloSuccessScreen() {
  const router = useRouter();
  const { selectedOpportunity } = useAppContext();

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <Text style={styles.title}>No booking found</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <Text style={styles.title}>
        Every bit counts — thank you for giving your time.
      </Text>
      <Text style={styles.subtitle}>{selectedOpportunity.title}</Text>
      <Text style={styles.body}>
        Your booking is set for today and shown in your agenda.
      </Text>
      <PrimaryButton onPress={() => router.push({ pathname: "/home" } as any)}>
        Find another match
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
    color: colors.dooey,
    marginBottom: spacing.sm,
  },
  body: {
    color: colors.gray,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
});
