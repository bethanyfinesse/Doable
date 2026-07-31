import { useRouter } from "expo-router";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { AppScreen } from "@/components/AppScreen";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

export default function SettingsScreen() {
  const router = useRouter();
  const { resetDemo, activeCrew } = useAppContext();

  return (
    <AppScreen>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Crew</Text>
        <Text style={styles.value}>
          {activeCrew ? activeCrew.name : "None"}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Calendar</Text>
        <Text style={styles.value}>Connected</Text>
      </View>
      <Pressable
        style={styles.resetButton}
        onPress={() => {
          resetDemo();
          router.replace({ pathname: "/signup" } as any);
        }}
      >
        <Text style={styles.resetText}>Reset demo</Text>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
    marginBottom: spacing.lg,
  },
  row: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  label: {
    color: colors.gray,
    fontWeight: "700",
  },
  value: {
    color: colors.ink,
    marginTop: spacing.sm,
  },
  resetButton: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.pink,
    alignItems: "center",
  },
  resetText: {
    color: colors.ink,
    fontWeight: "800",
  },
});
