import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing } from "@/theme/tokens";

export default function CalendarScreen() {
  const router = useRouter();
  const { setTiming } = useAppContext();
  return (
    <AppScreen>
      <Text style={styles.title}>Connect your calendar</Text>
      <Text style={styles.body}>
        We only read your availability and keep you in control. You can
        disconnect anytime.
      </Text>
      <PrimaryButton
        onPress={() => {
          setTiming("this-week");
          router.replace({ pathname: "/home" } as any);
        }}
      >
        Connect Calendar
      </PrimaryButton>
      <OutlineButton
        onPress={() => {
          router.replace({ pathname: "/home" } as any);
        }}
      >
        I’ll do this later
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
  body: {
    color: colors.gray,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
});
