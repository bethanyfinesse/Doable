import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { Chip } from "@/components/Chip";
import { useAppContext } from "@/context/AppContext";
import { causes } from "@/data/mockData";
import { colors, spacing } from "@/theme/tokens";

export default function CausesScreen() {
  const router = useRouter();
  const { causes: selectedCauses, toggleCause } = useAppContext();
  return (
    <AppScreen>
      <Text style={styles.title}>What do you care about?</Text>
      <Text style={styles.subtitle}>
        Pick the causes you want your help to support.
      </Text>
      <View style={styles.chipRow}>
        {causes.map((cause) => (
          <Chip
            key={cause}
            label={cause}
            selected={selectedCauses.includes(cause)}
            onPress={() => toggleCause(cause)}
          />
        ))}
      </View>
      <PrimaryButton
        onPress={() => router.push({ pathname: "/onboarding/mode" } as any)}
      >
        Continue
      </PrimaryButton>
      <OutlineButton
        onPress={() => router.push({ pathname: "/onboarding/mode" } as any)}
      >
        Skip
      </OutlineButton>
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
    fontSize: 16,
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
