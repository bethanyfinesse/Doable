import { View, Pressable, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { colors, radius, spacing } from "@/theme/tokens";

export function BottomNav() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => router.replace({ pathname: "/home" } as any)}
        style={styles.button}
      >
        <Text style={styles.label}>Home</Text>
      </Pressable>
      <Pressable
        onPress={() => router.replace({ pathname: "/profile" } as any)}
        style={styles.button}
      >
        <Text style={styles.label}>Profile</Text>
      </Pressable>
      <Pressable
        onPress={() => router.replace({ pathname: "/settings" } as any)}
        style={styles.button}
      >
        <Text style={styles.label}>Settings</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.pale,
    paddingVertical: spacing.sm,
  },
  button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  label: {
    color: colors.ink,
    fontWeight: "700",
  },
});
