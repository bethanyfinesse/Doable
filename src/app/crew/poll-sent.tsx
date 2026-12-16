import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { colors, spacing } from "@/theme/tokens";

export default function CrewPollSentScreen() {
  const router = useRouter();
  return (
    <AppScreen>
      <Text style={styles.title}>Poll sent to your crew!</Text>
      <Text style={styles.body}>
        Members can vote from the app. The winning option will be confirmed
        automatically.
      </Text>
      <PrimaryButton
        onPress={() => router.push({ pathname: "/crew/voting" } as any)}
      >
        View poll status
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  body: {
    color: colors.gray,
    marginVertical: spacing.lg,
    lineHeight: 22,
  },
});
